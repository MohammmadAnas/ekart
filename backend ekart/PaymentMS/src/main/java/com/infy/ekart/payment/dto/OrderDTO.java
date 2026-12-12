package com.infy.ekart.payment.dto;

import java.util.List;

public class OrderDTO {
    private Integer orderId;
    private String customerEmailId;
    private String orderStatus;
    private String paymentThrough;
    private Double totalPrice;
    
	private List<OrderedProductDTO> orderedProducts;  // 👈 new field

    // getters and setters
    public Integer getOrderId() { return orderId; }
    public void setOrderId(Integer orderId) { this.orderId = orderId; }

    public String getCustomerEmailId() { return customerEmailId; }
    public void setCustomerEmailId(String customerEmailId) { this.customerEmailId = customerEmailId; }

    public String getOrderStatus() { return orderStatus; }
    public void setOrderStatus(String orderStatus) { this.orderStatus = orderStatus; }

    public String getPaymentThrough() { return paymentThrough; }
    public void setPaymentThrough(String paymentThrough) { this.paymentThrough = paymentThrough; }

    public Double getTotalPrice() {
		return totalPrice;
	}
	public void setTotalPrice(Double totalPrice) {
		this.totalPrice = totalPrice;
	}
    
    public List<OrderedProductDTO> getOrderedProducts() { return orderedProducts; }
    public void setOrderedProducts(List<OrderedProductDTO> orderedProducts) { this.orderedProducts = orderedProducts; }
}
