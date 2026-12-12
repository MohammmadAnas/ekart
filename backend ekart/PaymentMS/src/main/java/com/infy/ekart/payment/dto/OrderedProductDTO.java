package com.infy.ekart.payment.dto;

public class OrderedProductDTO {
    private Integer productId;
    private Integer quantity;
    private ProductDTO product; // 👈 optional enrichment

    // getters and setters
    public Integer getProductId() { return productId; }
    public void setProductId(Integer productId) { this.productId = productId; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }

    public ProductDTO getProduct() { return product; }
    public void setProduct(ProductDTO product) { this.product = product; }
}

