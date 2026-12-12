package com.infy.ekart.payment.api;

import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.util.List;

import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.reactive.function.client.WebClient;

import com.infy.ekart.payment.dto.CardDTO;
import com.infy.ekart.payment.dto.OrderDTO;
import com.infy.ekart.payment.dto.TransactionDTO;
import com.infy.ekart.payment.exception.EKartPaymentException;
import com.infy.ekart.payment.exception.PayOrderFallbackException;
import com.infy.ekart.payment.repository.TransactionRepository;
import com.infy.ekart.payment.service.PaymentCircuitBreakerService;
import com.infy.ekart.payment.service.PaymentService;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Pattern;

@CrossOrigin
@RestController
@Validated
@RequestMapping("/payment-api")
public class PaymentAPI {

    private final TransactionRepository transactionRepository;

    @Autowired
    private PaymentService paymentService;

    @Autowired
    private Environment environment;

    @Autowired
    private WebClient.Builder webClientBuilder;

    @Autowired
    private PaymentCircuitBreakerService paymentCircuitBreakerService;

    private static final Log LOGGER = LogFactory.getLog(PaymentAPI.class);

    public PaymentAPI(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    @PostMapping("/customer/{customerEmailId:.+}/cards")
    public ResponseEntity<String> addNewCard(
            @Valid @RequestBody CardDTO cardDTO,
            @Pattern(regexp = "[a-zA-Z0-9._]+@[a-zA-Z]{2,}\\.[a-zA-Z][a-zA-Z.]+",
                     message = "{invalid.email.format}") @PathVariable("customerEmailId") String customerEmailId)
            throws EKartPaymentException, NoSuchAlgorithmException {

        LOGGER.info("Received request to add new card for customer: " + cardDTO.getCustomerEmailId());

        int cardId = paymentService.addCustomerCard(customerEmailId, cardDTO);
        String message = environment.getProperty("PaymentAPI.NEW_CARD_ADDED_SUCCESS") + cardId;

        return ResponseEntity.ok(message.trim());
    }

    @PutMapping("/update/card")
    public ResponseEntity<String> updateCustomerCard(@Valid @RequestBody CardDTO cardDTO)
            throws EKartPaymentException, NoSuchAlgorithmException {

        LOGGER.info("Received request to update card: " + cardDTO.getCardId() +
                " of customer: " + cardDTO.getCustomerEmailId());

        paymentService.updateCustomerCard(cardDTO);
        String modificationSuccessMsg = environment.getProperty("PaymentAPI.UPDATE_CARD_SUCCESS");
        return ResponseEntity.ok(modificationSuccessMsg);
    }

    @DeleteMapping("/customer/{customerEmailId:.+}/card/{cardID}/delete")
    public ResponseEntity<String> deleteCustomerCard(
            @PathVariable("cardID") Integer cardID,
            @Pattern(regexp = "[a-zA-Z0-9._]+@[a-zA-Z]{2,}\\.[a-zA-Z][a-zA-Z.]+",
                     message = "{invalid.email.format}") @PathVariable("customerEmailId") String customerEmailId)
            throws EKartPaymentException {

        LOGGER.info("Received request to delete card: " + cardID + " of customer: " + customerEmailId);

        paymentService.deleteCustomerCard(customerEmailId, cardID);
        String modificationSuccessMsg = environment.getProperty("PaymentAPI.CUSTOMER_CARD_DELETED_SUCCESS");
        return ResponseEntity.ok(modificationSuccessMsg);
    }

    @GetMapping("/customer/{customerEmailId}/card-type/{cardType}")
    public ResponseEntity<List<CardDTO>> getCardsOfCustomer(@PathVariable String customerEmailId,
                                                            @PathVariable String cardType)
            throws EKartPaymentException {

        List<CardDTO> cards = paymentService.getCustomerCardOfCardType(customerEmailId, cardType);
        return ResponseEntity.ok(cards);
    }

    @PostMapping("/customer/{customerEmailId}/order/{orderId}")
    @CircuitBreaker(name = "paymentService", fallbackMethod = "payForOrderFallback")
    public ResponseEntity<String> payForOrder(
            @Pattern(regexp = "[a-zA-Z0-9._]+@[a-zA-Z]{2,}\\.[a-zA-Z][a-zA-Z.]+",
                     message = "{invalid.email.format}") @PathVariable String customerEmailId,
            @PathVariable Integer orderId,
            @RequestBody TransactionDTO transactionDTO)
            throws NoSuchAlgorithmException, EKartPaymentException, PayOrderFallbackException {

        LOGGER.info("Received payment request for customer: " + customerEmailId);

        OrderDTO orderDTO = webClientBuilder.build()
                .get()
                .uri("http://CustomerMS/Ekart/customerorder-api/order/{orderId}", orderId)
                .retrieve()
                .bodyToMono(OrderDTO.class)
                .block();

        transactionDTO.setOrder(orderDTO);
        transactionDTO.setTransactionDate(LocalDateTime.now());
        transactionDTO.setTotalPrice(orderDTO.getTotalPrice());

        TransactionDTO authenticatedTransaction = paymentService.authenticatePayment(customerEmailId, transactionDTO);
        transactionDTO.setTransactionStatus(authenticatedTransaction.getTransactionStatus());

        Integer transactionId = paymentService.addTransaction(transactionDTO);

        paymentCircuitBreakerService.updateOrderAfterPayment(orderId, transactionDTO.getTransactionStatus());

        String msg = environment.getProperty("PaymentAPI.TRANSACTION_SUCCESSFULL_ONE") + " " +
                transactionDTO.getTotalPrice() + " " +
                environment.getProperty("PaymentAPI.TRANSACTION_SUCCESSFULL_TWO") + " " +
                orderDTO.getOrderId() + " " +
                environment.getProperty("PaymentAPI.TRANSACTION_SUCCESSFULL_THREE") + " " +
                transactionId;

        return ResponseEntity.ok(msg);
    }

    public ResponseEntity<String> payForOrderFallback(@PathVariable String customerEmailId,
                                                      @PathVariable Integer orderId,
                                                      @Valid @RequestBody TransactionDTO transactionDTO,
                                                      RuntimeException exception) {

        LOGGER.info("************* In Fallback **************");
        LOGGER.info("Customer Email Id: " + customerEmailId + ", Order Id: " + transactionDTO.getOrder().getOrderId());

        String message;
        String cvvFailureMsg = environment.getProperty("Payment.TRANSACTION_FAILED_CVV_NOT_MATCHING");

        if (exception.getMessage().equals(cvvFailureMsg)) {
            message = cvvFailureMsg;
        } else {
            message = environment.getProperty("PaymentAPI.PAYMENT_FAILURE_FALLBACK");
        }

        return ResponseEntity.ok(message);
    }
}
