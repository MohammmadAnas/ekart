package com.infy.ekart.cart.api;

import java.util.Set;

import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cloud.client.discovery.DiscoveryClient;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.reactive.function.client.WebClient;

import com.infy.ekart.cart.dto.CartProductDTO;
import com.infy.ekart.cart.dto.CustomerCartDTO;
import com.infy.ekart.cart.dto.ProductDTO;
import com.infy.ekart.cart.exception.EKartCustomerCartException;
import com.infy.ekart.cart.service.CustomerCartService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

@CrossOrigin
@RestController
@Validated
@RequestMapping(value = "/customercart-api")
public class CustomerCartAPI {

    @Autowired
    private WebClient.Builder webClientBuilder;

    @Autowired
    private CustomerCartService customerCartService;

    @Autowired
    private DiscoveryClient discoveryClient;

    @Autowired
    private Environment environment;

    private final Log logger = LogFactory.getLog(CustomerCartAPI.class);

    @PostMapping(value = "/products")
    public ResponseEntity<String> addProductToCart(@Valid @RequestBody CustomerCartDTO customerCartDTO)
            throws EKartCustomerCartException {
        logger.info("Received a request to add products for " + customerCartDTO.getCustomerEmailId());
        Integer cartId = customerCartService.addProductToCart(customerCartDTO);
        String message = environment.getProperty("CustomerCartAPI.PRODUCT_ADDED_TO_CART");
        return new ResponseEntity<>(message + " " + cartId, HttpStatus.CREATED);
    }

    @GetMapping("/test")
    public Object test() {
        return discoveryClient.getInstances("ProductMS");
    }

    @GetMapping(value = "/customer/{customerEmailId}/products")
    public ResponseEntity<Set<CartProductDTO>> getProductsFromCart(
            @Pattern(regexp = "[a-zA-Z0-9._]+@[a-zA-Z]{2,}\\.[a-zA-Z][a-zA-Z.]+", 
                     message = "{invalid.customeremail.format}") 
            @PathVariable("customerEmailId") String customerEmailId)
            throws EKartCustomerCartException {

        logger.info("Received a request to get products details from the cart of " + customerEmailId);

        Set<CartProductDTO> cartProductDTOs = customerCartService.getProductsFromCart(customerEmailId);

        for (CartProductDTO cartProductDTO : cartProductDTOs) {
            ProductDTO productDTO = webClientBuilder.build()
                    .get()
                    .uri("http://ProductMS/Ekart/product-api/product/" +
                         cartProductDTO.getProduct().getProductId())
                    .retrieve()
                    .bodyToMono(ProductDTO.class)
                    .block();

            cartProductDTO.setProduct(productDTO);
        }

        return new ResponseEntity<>(cartProductDTOs, HttpStatus.OK);
    }

    @DeleteMapping(value = "/customer/{customerEmailId}/product/{productId}")
    public ResponseEntity<String> deleteProductFromCart(
            @Pattern(regexp = "[a-zA-Z0-9._]+@[a-zA-Z]{2,}\\.[a-zA-Z][a-zA-Z.]+", 
                     message = "{invalid.customeremail.format}") 
            @PathVariable("customerEmailId") String customerEmailId,
            @NotNull(message = "{cartproduct.productid.absent}") 
            @PathVariable("productId") Integer productId)
            throws EKartCustomerCartException {

        customerCartService.deleteProductFromCart(customerEmailId, productId);
        String successMessage = environment.getProperty("CustomerCartAPI.PRODUCT_DELETED_FROM_CART_SUCCESS");
        return new ResponseEntity<>(successMessage, HttpStatus.OK);
    }

    @PutMapping(value = "/customer/{customerEmailId}/product/{productId}")
    public ResponseEntity<String> modifyQuantityOfProductInCart(
            @Pattern(regexp = "[a-zA-Z0-9._]+@[a-zA-Z]{2,}\\.[a-zA-Z][a-zA-Z.]+", 
                     message = "{invalid.customeremail.format}") 
            @PathVariable("customerEmailId") String customerEmailId,
            @NotNull(message = "{cartproduct.productid.absent}") 
            @PathVariable("productId") Integer productId,
            @RequestBody Integer quantity) throws EKartCustomerCartException {

        customerCartService.modifyQuantityOfProductInCart(customerEmailId, productId, quantity);
        String successMessage = environment.getProperty("CustomerCartAPI.PRODUCT_QUANTITY_UPDATE_FROM_CART_SUCCESS");
        return new ResponseEntity<>(successMessage, HttpStatus.OK);
    }

    @DeleteMapping(value = "/customer/{customerEmailId}/products")
    public ResponseEntity<String> deleteAllProductsFromCart(
            @Pattern(regexp = "[a-zA-Z0-9._]+@[a-zA-Z]{2,}\\.[a-zA-Z][a-zA-Z.]+", 
                     message = "{invalid.customeremail.format}") 
            @PathVariable("customerEmailId") String customerEmailId)
            throws EKartCustomerCartException {

        logger.info("Received a request to clear the cart of " + customerEmailId);
        customerCartService.deleteAllProductsFromCart(customerEmailId);
        String message = environment.getProperty("CustomerCartAPI.ALL_PRODUCTS_DELETED");
        return new ResponseEntity<>(message, HttpStatus.OK);
    }
}
