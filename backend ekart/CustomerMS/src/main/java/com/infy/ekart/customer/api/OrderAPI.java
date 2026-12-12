package com.infy.ekart.customer.api;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import com.infy.ekart.customer.dto.CartProductDTO;
import com.infy.ekart.customer.dto.OrderDTO;
import com.infy.ekart.customer.dto.OrderStatus;
import com.infy.ekart.customer.dto.OrderedProductDTO;
import com.infy.ekart.customer.dto.PaymentThrough;
import com.infy.ekart.customer.dto.ProductDTO;
import com.infy.ekart.customer.exception.EKartCustomerException;
import com.infy.ekart.customer.service.OrderService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

@RestController
@RequestMapping(value = "/customerorder-api")
@Validated
public class OrderAPI {

    @Autowired
    private OrderService orderService;

    @Autowired
    private Environment environment;

    @Autowired
    private RestTemplate template;

    // Fetch all orders
    @GetMapping(value = "/orders")
    public ResponseEntity<List<OrderDTO>> getAllOrders() throws EKartCustomerException {
        List<OrderDTO> orders = orderService.findAllOrders();
        return new ResponseEntity<>(orders, HttpStatus.OK);
    }

    // Place a new order
    @PostMapping(value = "/place-order")
    public ResponseEntity<String> placeOrder(@Valid @RequestBody OrderDTO order) throws EKartCustomerException {

        // Fetch cart products from CartMS
        ResponseEntity<CartProductDTO[]> cartProductDTOsResponse = template.getForEntity(
                "http://CustomerCartMS/Ekart/customercart-api/customer/" + order.getCustomerEmailId() + "/products",
                CartProductDTO[].class);

        CartProductDTO[] cartProductDTOs = cartProductDTOsResponse.getBody();

        // Clear the cart
        template.delete("http://CustomerCartMS/Ekart/customercart-api/customer/" + order.getCustomerEmailId() + "/products");

        // Convert cart products to ordered products
        List<OrderedProductDTO> orderedProductDTOs = new ArrayList<>();
        for (CartProductDTO cartProductDTO : cartProductDTOs) {
            OrderedProductDTO orderedProductDTO = new OrderedProductDTO();
            orderedProductDTO.setProduct(cartProductDTO.getProduct());
            orderedProductDTO.setQuantity(cartProductDTO.getQuantity());
            orderedProductDTOs.add(orderedProductDTO);
        }
        order.setOrderedProducts(orderedProductDTOs);

        // Save order
        Integer orderId = orderService.placeOrder(order);

        String successMsg = environment.getProperty("OrderAPI.ORDER_PLACED_SUCCESSFULLY");
        return new ResponseEntity<>(successMsg + orderId, HttpStatus.CREATED);
    }

    // Fetch order details by orderId
    @GetMapping(value = "/order/{orderId}")
    public ResponseEntity<OrderDTO> getOrderDetails(
            @NotNull(message = "{orderId.absent}") @PathVariable Integer orderId) throws EKartCustomerException {

        OrderDTO orderDTO = orderService.getOrderDetails(orderId);

        for (OrderedProductDTO orderedProductDTO : orderDTO.getOrderedProducts()) {
            ResponseEntity<ProductDTO> productResponse = template.getForEntity(
                    "http://ProductMS/Ekart/product-api/product/" + orderedProductDTO.getOrderedProductId(),
                    ProductDTO.class);
            orderedProductDTO.setProduct(productResponse.getBody());
        }

        return new ResponseEntity<>(orderDTO, HttpStatus.OK);
    }

    // Fetch all orders of a customer
    @GetMapping(value = "/customer/{customerEmailId}/orders")
    public ResponseEntity<List<OrderDTO>> getOrdersOfCustomer(
            @Pattern(regexp = "[a-zA-Z0-9._]+@[a-zA-Z]{2,}\\.[a-zA-Z][a-zA-Z.]+", message = "{invalid.email.format}")
            @PathVariable String customerEmailId) throws EKartCustomerException {

        List<OrderDTO> orderDTOs = orderService.findOrdersByCustomerEmailId(customerEmailId);

        for (OrderDTO orderDTO : orderDTOs) {
            for (OrderedProductDTO orderedProductDTO : orderDTO.getOrderedProducts()) {
                ResponseEntity<ProductDTO> productResponse = template.getForEntity(
                        "http://ProductMS/Ekart/product-api/product/" + orderedProductDTO.getProduct().getProductId(),
                        ProductDTO.class);
                orderedProductDTO.setProduct(productResponse.getBody());
            }
        }
        return new ResponseEntity<>(orderDTOs, HttpStatus.OK);
    }

    // Update order status after payment
    @PutMapping(value = "/order/{orderId}/update/order-status")
    public void updateOrderAfterPayment(
            @NotNull(message = "{orderId.absent}") @PathVariable Integer orderId,
            @RequestBody String transactionStatus) throws EKartCustomerException {

        if (transactionStatus.trim().equalsIgnoreCase("TRANSACTION_SUCCESS")) {
            orderService.updateOrderStatus(orderId, OrderStatus.CONFIRMED);

            OrderDTO orderDTO = orderService.getOrderDetails(orderId);
            for (OrderedProductDTO orderedProductDTO : orderDTO.getOrderedProducts()) {
                template.put(
                        "http://ProductMS/Ekart/product-api/update/" + orderedProductDTO.getProduct().getProductId(),
                        orderedProductDTO.getQuantity());
            }
        } else {
            orderService.updateOrderStatus(orderId, OrderStatus.CANCELLED);
        }
    }

    // Update payment option
    @PutMapping(value = "/order/{orderId}/update/payment-through")
    public void updatePaymentOption(
            @NotNull(message = "{orderId.absent}") @PathVariable Integer orderId,
            @RequestBody String paymentThrough) throws EKartCustomerException {

        if (paymentThrough.equalsIgnoreCase("DEBIT_CARD")) {
            orderService.updatePaymentThrough(orderId, PaymentThrough.DEBIT_CARD);
        } else {
            orderService.updatePaymentThrough(orderId, PaymentThrough.CREDIT_CARD);
        }
    }
}
