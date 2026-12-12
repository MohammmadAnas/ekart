package com.infy.ekart.payment.service;

import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.reactive.function.client.WebClient;

import com.infy.ekart.payment.dto.TransactionStatus;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;

@Service
public class PaymentCircuitBreakerService {

    private static final Log LOGGER = LogFactory.getLog(PaymentCircuitBreakerService.class);

    @Autowired
    private WebClient.Builder webClientBuilder;

    @Autowired
    private RestTemplate restTemplate;

    /**
     * Updates the order status in CustomerMS after payment.
     * Uses CircuitBreaker for resilience.
     */
    @CircuitBreaker(name = "customerOrderService", fallbackMethod = "updateOrderFallback")
    public void updateOrderAfterPayment(Integer orderId, TransactionStatus transactionStatus) {
        LOGGER.info("Before customer service call");

        webClientBuilder.build()
                .put()
                .uri("http://CustomerMS/Ekart/customerorder-api/order/{orderId}/update/order-status", orderId)
                .bodyValue(transactionStatus.toString())
                .retrieve()
                .bodyToMono(Void.class)
                .block();

        LOGGER.info("After customer service call");
    }

    /**
     * Fallback method if CustomerMS is unavailable.
     */
    public void updateOrderFallback(Integer orderId, TransactionStatus transactionStatus, Throwable t) {
        LOGGER.error("Fallback triggered for orderId: " + orderId + ", status: " + transactionStatus, t);
        // You can add custom handling here, e.g., queue update for retry
    }
}
