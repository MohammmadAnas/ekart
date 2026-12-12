package com.infy.ekart.customer.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.infy.ekart.customer.dto.CustomerDTO;
import com.infy.ekart.customer.dto.OrderDTO;
import com.infy.ekart.customer.dto.OrderStatus;
import com.infy.ekart.customer.dto.OrderedProductDTO;
import com.infy.ekart.customer.dto.PaymentThrough;
import com.infy.ekart.customer.dto.ProductDTO;
import com.infy.ekart.customer.entity.Order;
import com.infy.ekart.customer.entity.OrderedProduct;
import com.infy.ekart.customer.exception.EKartCustomerException;
import com.infy.ekart.customer.repository.OrderRepository;

@Service("orderService")
@Transactional
public class OrderServiceImpl implements OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CustomerService customerService;

    private final ModelMapper mapper = new ModelMapper();

    @Override
    public List<OrderDTO> findAllOrders() throws EKartCustomerException {
        Iterable<Order> orders = orderRepository.findAll();
        List<OrderDTO> list = new ArrayList<>();
        for (Order order : orders) {
            OrderDTO dto = mapper.map(order, OrderDTO.class);
            list.add(dto);
        }
        return list;
    }

    @Override
    public Integer placeOrder(OrderDTO orderDTO) throws EKartCustomerException {
        CustomerDTO customerDTO = customerService.getCustomerByEmailId(orderDTO.getCustomerEmailId());

        if (customerDTO.getAddress() == null || customerDTO.getAddress().isBlank()) {
            throw new EKartCustomerException("OrderService.ADDRESS_NOT_AVAILABLE");
        }

        Order order = new Order();
        order.setDeliveryAddress(customerDTO.getAddress());
        order.setCustomerEmailId(orderDTO.getCustomerEmailId());
        order.setDateOfDelivery(orderDTO.getDateOfDelivery());
        order.setDateOfOrder(LocalDateTime.now());
        order.setPaymentThrough(PaymentThrough.valueOf(orderDTO.getPaymentThrough()));

        if (order.getPaymentThrough().equals(PaymentThrough.CREDIT_CARD)) {
            order.setDiscount(10.0d);
        } else {
            order.setDiscount(5.0d);
        }

        order.setOrderStatus(OrderStatus.PLACED);

        double price = 0.0;
        List<OrderedProduct> orderedProducts = new ArrayList<>();

        for (OrderedProductDTO orderedProductDTO : orderDTO.getOrderedProducts()) {
            if (orderedProductDTO.getProduct().getAvailableQuantity() < orderedProductDTO.getQuantity()) {
                throw new EKartCustomerException("OrderService.INSUFFICIENT_STOCK");
            }

            OrderedProduct orderedProduct = new OrderedProduct();
            orderedProduct.setProductId(orderedProductDTO.getProduct().getProductId());
            orderedProduct.setQuantity(orderedProductDTO.getQuantity());
            orderedProducts.add(orderedProduct);

            price += orderedProductDTO.getQuantity() * orderedProductDTO.getProduct().getPrice();
        }

        order.setOrderedProducts(orderedProducts);
        order.setTotalPrice(price * (100 - order.getDiscount()) / 100);

        orderRepository.save(order);
        return order.getOrderId();
    }

    @Override
    public OrderDTO getOrderDetails(Integer orderId) throws EKartCustomerException {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new EKartCustomerException("OrderService.ORDER_NOT_FOUND"));

        OrderDTO orderDTO = new OrderDTO();
        orderDTO.setOrderId(orderId);
        orderDTO.setCustomerEmailId(order.getCustomerEmailId());
        orderDTO.setDateOfDelivery(order.getDateOfDelivery());
        orderDTO.setDateOfOrder(order.getDateOfOrder());
        orderDTO.setPaymentThrough(order.getPaymentThrough().toString());
        orderDTO.setTotalPrice(order.getTotalPrice());
        orderDTO.setOrderStatus(order.getOrderStatus().toString());
        orderDTO.setDiscount(order.getDiscount());

        List<OrderedProductDTO> orderedProductDTOs = new ArrayList<>();
        for (OrderedProduct orderedProduct : order.getOrderedProducts()) {
            OrderedProductDTO orderedProductDTO = new OrderedProductDTO();
            ProductDTO productDTO = new ProductDTO();
            productDTO.setProductId(orderedProduct.getProductId());
            orderedProductDTO.setOrderedProductId(orderedProduct.getOrderedProductId());
            orderedProductDTO.setQuantity(orderedProduct.getQuantity());
            orderedProductDTO.setProduct(productDTO);
            orderedProductDTOs.add(orderedProductDTO);
        }
        orderDTO.setOrderedProducts(orderedProductDTOs);

        return orderDTO;
    }

    @Override
    public void updateOrderStatus(Integer orderId, OrderStatus orderStatus) throws EKartCustomerException {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new EKartCustomerException("OrderService.ORDER_NOT_FOUND"));
        order.setOrderStatus(orderStatus);
        orderRepository.save(order);
    }

    @Override
    public void updatePaymentThrough(Integer orderId, PaymentThrough paymentThrough) throws EKartCustomerException {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new EKartCustomerException("OrderService.ORDER_NOT_FOUND"));

        if (order.getOrderStatus().equals(OrderStatus.CONFIRMED)) {
            throw new EKartCustomerException("OrderService.TRANSACTION_ALREADY_DONE");
        }

        order.setPaymentThrough(paymentThrough);
        orderRepository.save(order);
    }

    @Override
    public List<OrderDTO> findOrdersByCustomerEmailId(String emailId) throws EKartCustomerException {
        List<Order> orders = orderRepository.findByCustomerEmailId(emailId);
        if (orders.isEmpty()) {
            throw new EKartCustomerException("OrderService.NO_ORDERS_FOUND");
        }

        List<OrderDTO> orderDTOs = new ArrayList<>();
        for (Order order : orders) {
            OrderDTO orderDTO = new OrderDTO();
            orderDTO.setOrderId(order.getOrderId());
            orderDTO.setCustomerEmailId(order.getCustomerEmailId());
            orderDTO.setDateOfDelivery(order.getDateOfDelivery());
            orderDTO.setDateOfOrder(order.getDateOfOrder());
            orderDTO.setPaymentThrough(order.getPaymentThrough().toString());
            orderDTO.setTotalPrice(order.getTotalPrice());
            orderDTO.setOrderStatus(order.getOrderStatus().toString());
            orderDTO.setDiscount(order.getDiscount());

            List<OrderedProductDTO> orderedProductDTOs = new ArrayList<>();
            for (OrderedProduct orderedProduct : order.getOrderedProducts()) {
                OrderedProductDTO orderedProductDTO = new OrderedProductDTO();
                ProductDTO productDTO = new ProductDTO();
                productDTO.setProductId(orderedProduct.getProductId());
                orderedProductDTO.setOrderedProductId(orderedProduct.getOrderedProductId());
                orderedProductDTO.setQuantity(orderedProduct.getQuantity());
                orderedProductDTO.setProduct(productDTO);
                orderedProductDTOs.add(orderedProductDTO);
            }
            orderDTO.setOrderedProducts(orderedProductDTOs);
            orderDTO.setDeliveryAddress(order.getDeliveryAddress());
            orderDTOs.add(orderDTO);
        }
        return orderDTOs;
    }
}
