package com.infy.ekart.customer.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.PositiveOrZero;

public class CartProductDTO {

    private Integer cartProductId;

    @Valid
    private ProductDTO product;

    @PositiveOrZero(message = "{cartproduct.invalid.quantity}")
    private Integer quantity;

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public Integer getCartProductId() {
        return cartProductId;
    }

    public void setCartProductId(Integer cartProductId) {
        this.cartProductId = cartProductId;
    }

    public ProductDTO getProduct() {
        return product;
    }

    public void setProduct(ProductDTO product) {
        this.product = product;
    }

    @Override
    public int hashCode() {
        final int prime = 31;
        int result = 1;
        Integer productId = (product != null ? product.getProductId() : null);
        result = prime * result + ((productId == null) ? 0 : productId.hashCode());
        return result;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj)
            return true;
        if (obj == null || getClass() != obj.getClass())
            return false;

        CartProductDTO other = (CartProductDTO) obj;

        Integer thisProductId = (this.product != null ? this.product.getProductId() : null);
        Integer otherProductId = (other.product != null ? other.product.getProductId() : null);

        if (thisProductId == null) {
            return otherProductId == null;
        } else {
            return thisProductId.equals(otherProductId);
        }
    }

    @Override
    public String toString() {
        return "CartProductDTO [cartProductId=" + cartProductId +
               ", product=" + product +
               ", quantity=" + quantity + "]";
    }
}
