package com.infy.ekart.customer.service;

import java.util.List;

import com.infy.ekart.customer.dto.OrderDTO;
import com.infy.ekart.customer.dto.OrderStatus;
import com.infy.ekart.customer.dto.PaymentThrough;
import com.infy.ekart.customer.exception.EKartCustomerException;

public interface OrderService {

    /**
     * Places a new order.
     * @param orderDTO Order details
     * @return Generated orderId
     * @throws EKartCustomerException if order placement fails
     */
    Integer placeOrder(OrderDTO orderDTO) throws EKartCustomerException;

    /**
     * Fetches details of a specific order.
     * @param orderId Order identifier
     * @return OrderDTO containing order details
     * @throws EKartCustomerException if order not found
     */
    OrderDTO getOrderDetails(Integer orderId) throws EKartCustomerException;

    /**
     * Finds all orders placed by a specific customer.
     * @param emailId Customer's email
     * @return List of OrderDTOs
     * @throws EKartCustomerException if no orders found
     */
    List<OrderDTO> findOrdersByCustomerEmailId(String emailId) throws EKartCustomerException;

    /**
     * Retrieves all orders in the system.
     * @return List of OrderDTOs
     * @throws EKartCustomerException if retrieval fails
     */
    List<OrderDTO> findAllOrders() throws EKartCustomerException;

    /**
     * Updates the status of an order.
     * @param orderId Order identifier
     * @param orderStatus New status
     * @throws EKartCustomerException if update fails
     */
    void updateOrderStatus(Integer orderId, OrderStatus orderStatus) throws EKartCustomerException;

    /**
     * Updates the payment method of an order.
     * @param orderId Order identifier
     * @param paymentThrough Payment method (DEBIT_CARD or CREDIT_CARD)
     * @throws EKartCustomerException if update fails
     */
    void updatePaymentThrough(Integer orderId, PaymentThrough paymentThrough) throws EKartCustomerException;
}
