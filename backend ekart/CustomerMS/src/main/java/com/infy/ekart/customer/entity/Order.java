package com.infy.ekart.customer.entity;

import java.time.LocalDateTime;
import java.util.List;

import com.infy.ekart.customer.dto.OrderStatus;
import com.infy.ekart.customer.dto.PaymentThrough;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity
@Table(name = "EK_ORDER")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ORDER_ID")
    private Integer orderId;

    @Column(name = "CUSTOMER_EMAIL_ID", nullable = false)
    private String customerEmailId;

    @Column(name = "DATE_OF_ORDER")
    private LocalDateTime dateOfOrder;

    @Column(name = "DISCOUNT")
    private Double discount;

    @Column(name = "TOTAL_PRICE")
    private Double totalPrice;

    @Enumerated(EnumType.STRING)
    @Column(name = "ORDER_STATUS")
    private OrderStatus orderStatus;

    @Enumerated(EnumType.STRING)
    @Column(name = "PAYMENT_THROUGH")
    private PaymentThrough paymentThrough;

    @Column(name = "DATE_OF_DELIVERY")
    private LocalDateTime dateOfDelivery;

    @OneToMany(cascade = CascadeType.ALL)
    @JoinColumn(name = "ORDER_ID") // foreign key in OrderedProduct table
    private List<OrderedProduct> orderedProducts;

    @Column(name = "DELIVERY_ADDRESS")
    private String deliveryAddress;

    public Integer getOrderId() {
        return orderId;
    }
    public void setOrderId(Integer orderId) {
        this.orderId = orderId;
    }

    public String getCustomerEmailId() {
        return customerEmailId;
    }
    public void setCustomerEmailId(String customerEmailId) {
        this.customerEmailId = customerEmailId;
    }

    public LocalDateTime getDateOfOrder() {
        return dateOfOrder;
    }
    public void setDateOfOrder(LocalDateTime dateOfOrder) {
        this.dateOfOrder = dateOfOrder;
    }

    public Double getDiscount() {
        return discount;
    }
    public void setDiscount(Double discount) {
        this.discount = discount;
    }

    public Double getTotalPrice() {
        return totalPrice;
    }
    public void setTotalPrice(Double totalPrice) {
        this.totalPrice = totalPrice;
    }

    public OrderStatus getOrderStatus() {
        return orderStatus;
    }
    public void setOrderStatus(OrderStatus orderStatus) {
        this.orderStatus = orderStatus;
    }

    public PaymentThrough getPaymentThrough() {
        return paymentThrough;
    }
    public void setPaymentThrough(PaymentThrough paymentThrough) {
        this.paymentThrough = paymentThrough;
    }

    public LocalDateTime getDateOfDelivery() {
        return dateOfDelivery;
    }
    public void setDateOfDelivery(LocalDateTime dateOfDelivery) {
        this.dateOfDelivery = dateOfDelivery;
    }

    public List<OrderedProduct> getOrderedProducts() {
        return orderedProducts;
    }
    public void setOrderedProducts(List<OrderedProduct> orderedProducts) {
        this.orderedProducts = orderedProducts;
    }

    public String getDeliveryAddress() {
        return deliveryAddress;
    }
    public void setDeliveryAddress(String deliveryAddress) {
        this.deliveryAddress = deliveryAddress;
    }

    @Override
    public String toString() {
        return "Order [orderId=" + orderId +
               ", customerEmailId=" + customerEmailId +
               ", dateOfOrder=" + dateOfOrder +
               ", discount=" + discount +
               ", totalPrice=" + totalPrice +
               ", orderStatus=" + orderStatus +
               ", paymentThrough=" + paymentThrough +
               ", dateOfDelivery=" + dateOfDelivery +
               ", deliveryAddress=" + deliveryAddress +
               ", orderedProducts=" + orderedProducts + "]";
    }
}
