package com.infy.ekart.cart.service;

import java.util.HashSet;
import java.util.Optional;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.infy.ekart.cart.dto.CartProductDTO;
import com.infy.ekart.cart.dto.CustomerCartDTO;
import com.infy.ekart.cart.dto.ProductDTO;
import com.infy.ekart.cart.entity.CartProduct;
import com.infy.ekart.cart.entity.CustomerCart;
import com.infy.ekart.cart.exception.EKartCustomerCartException;
import com.infy.ekart.cart.repository.CartProductRepository;
import com.infy.ekart.cart.repository.CustomerCartRepository;

@Service(value = "customerCartService")
@Transactional
public class CustomerCartServiceImpl implements CustomerCartService {

    @Autowired
    private CustomerCartRepository customerCartRepository;

    @Autowired
    private CartProductRepository cartProductRepository;

    // Adds new products into the customer cart
    @Override
    public Integer addProductToCart(CustomerCartDTO customerCartDTO) throws EKartCustomerCartException {
        Set<CartProduct> cartProducts = new HashSet<>();
        Integer cartId;

        for (CartProductDTO cartProductDTO : customerCartDTO.getCartProducts()) {
            CartProduct cartProduct = new CartProduct();
            cartProduct.setProductId(cartProductDTO.getProduct().getProductId());
            cartProduct.setQuantity(cartProductDTO.getQuantity());
            cartProducts.add(cartProduct);
        }

        Optional<CustomerCart> cartOptional = customerCartRepository.findByCustomerEmailId(customerCartDTO.getCustomerEmailId());

        if (cartOptional.isEmpty()) {
            CustomerCart newCart = new CustomerCart();
            newCart.setCustomerEmailId(customerCartDTO.getCustomerEmailId());
            newCart.setCartProducts(cartProducts);
            customerCartRepository.save(newCart);
            cartId = newCart.getCartId();
        } else {
            CustomerCart cart = cartOptional.get();
            for (CartProduct cartProductToBeAdded : cartProducts) {
                boolean alreadyPresent = false;
                for (CartProduct cartProductFromCart : cart.getCartProducts()) {
                    if (cartProductFromCart.equals(cartProductToBeAdded)) {
                        cartProductFromCart.setQuantity(
                            cartProductFromCart.getQuantity() + cartProductToBeAdded.getQuantity()
                        );
                        alreadyPresent = true;
                        break;
                    }
                }
                if (!alreadyPresent) {
                    cart.getCartProducts().add(cartProductToBeAdded);
                }
            }
            cartId = cart.getCartId();
        }
        return cartId;
    }

    // Retrieves customer cart details
    @Override
    public Set<CartProductDTO> getProductsFromCart(String customerEmailId) throws EKartCustomerCartException {
        CustomerCart cart = customerCartRepository.findByCustomerEmailId(customerEmailId)
                .orElseThrow(() -> new EKartCustomerCartException("CustomerCartService.NO_CART_FOUND"));

        if (cart.getCartProducts().isEmpty()) {
            throw new EKartCustomerCartException("CustomerCartService.NO_PRODUCT_ADDED_TO_CART");
        }

        Set<CartProductDTO> cartProductsDTO = new HashSet<>();
        for (CartProduct cartProduct : cart.getCartProducts()) {
            CartProductDTO cartProductDTO = new CartProductDTO();
            cartProductDTO.setCartProductId(cartProduct.getCartProductId());
            cartProductDTO.setQuantity(cartProduct.getQuantity());

            ProductDTO productDTO = new ProductDTO();
            productDTO.setProductId(cartProduct.getProductId());
            cartProductDTO.setProduct(productDTO);

            cartProductsDTO.add(cartProductDTO);
        }
        return cartProductsDTO;
    }

    // Deletes a single product from cart
    @Override
    public void deleteProductFromCart(String customerEmailId, Integer productId) throws EKartCustomerCartException {
        CustomerCart cart = customerCartRepository.findByCustomerEmailId(customerEmailId)
                .orElseThrow(() -> new EKartCustomerCartException("CustomerCartService.NO_CART_FOUND"));

        if (cart.getCartProducts().isEmpty()) {
            throw new EKartCustomerCartException("CustomerCartService.NO_PRODUCT_ADDED_TO_CART");
        }

        CartProduct selectedProduct = cart.getCartProducts().stream()
                .filter(p -> p.getProductId().equals(productId))
                .findFirst()
                .orElseThrow(() -> new EKartCustomerCartException("CustomerCartService.PRODUCT_ALREADY_NOT_AVAILABLE"));

        cart.getCartProducts().remove(selectedProduct);
        cartProductRepository.delete(selectedProduct);
    }

    // Deletes all products from cart
    @Override
    public void deleteAllProductsFromCart(String customerEmailId) throws EKartCustomerCartException {
        CustomerCart cart = customerCartRepository.findByCustomerEmailId(customerEmailId)
                .orElseThrow(() -> new EKartCustomerCartException("CustomerCartService.NO_CART_FOUND"));

        if (cart.getCartProducts().isEmpty()) {
            throw new EKartCustomerCartException("CustomerCartService.NO_PRODUCT_ADDED_TO_CART");
        }

        // Copy to avoid ConcurrentModificationException
        Set<CartProduct> productsToDelete = new HashSet<>(cart.getCartProducts());
        cart.getCartProducts().clear();

        for (CartProduct product : productsToDelete) {
            cartProductRepository.delete(product);
        }
    }

    // Modifies quantity of a product in cart
    @Override
    public void modifyQuantityOfProductInCart(String customerEmailId, Integer productId, Integer quantity)
            throws EKartCustomerCartException {

        CustomerCart cart = customerCartRepository.findByCustomerEmailId(customerEmailId)
                .orElseThrow(() -> new EKartCustomerCartException("CustomerCartService.NO_CART_FOUND"));

        if (cart.getCartProducts().isEmpty()) {
            throw new EKartCustomerCartException("CustomerCartService.NO_PRODUCT_ADDED_TO_CART");
        }

        CartProduct selectedProduct = cart.getCartProducts().stream()
                .filter(p -> p.getProductId().equals(productId))
                .findFirst()
                .orElseThrow(() -> new EKartCustomerCartException("CustomerCartService.PRODUCT_ALREADY_NOT_AVAILABLE"));

        selectedProduct.setQuantity(quantity);
    }
}
