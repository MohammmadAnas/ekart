package com.infy.ekart.payment.service;

import java.security.NoSuchAlgorithmException;
import java.util.List;

import com.infy.ekart.payment.dto.CardDTO;
import com.infy.ekart.payment.dto.TransactionDTO;
import com.infy.ekart.payment.exception.EKartPaymentException;
import com.infy.ekart.payment.exception.PayOrderFallbackException;

public interface PaymentService {

    /**
     * Adds a new card for the given customer.
     * @param customerEmailId Customer's email ID
     * @param cardDTO Card details
     * @return Generated card ID
     * @throws EKartPaymentException if validation fails
     * @throws NoSuchAlgorithmException if hashing fails
     */
    Integer addCustomerCard(String customerEmailId, CardDTO cardDTO)
            throws EKartPaymentException, NoSuchAlgorithmException;

    /**
     * Updates an existing card.
     * @param cardDTO Updated card details
     * @throws EKartPaymentException if validation fails
     * @throws NoSuchAlgorithmException if hashing fails
     */
    void updateCustomerCard(CardDTO cardDTO)
            throws EKartPaymentException, NoSuchAlgorithmException;

    /**
     * Deletes a card for the given customer.
     * @param customerEmailId Customer's email ID
     * @param cardId Card ID to delete
     * @throws EKartPaymentException if card not found
     */
    void deleteCustomerCard(String customerEmailId, Integer cardId)
            throws EKartPaymentException;

    /**
     * Retrieves a card by its ID.
     * @param cardId Card ID
     * @return Card details
     * @throws EKartPaymentException if card not found
     */
    CardDTO getCard(Integer cardId) throws EKartPaymentException;

    /**
     * Retrieves all cards of a given type for a customer.
     * @param customerEmailId Customer's email ID
     * @param cardType Card type (CREDIT_CARD/DEBIT_CARD)
     * @return List of cards
     * @throws EKartPaymentException if no cards found
     */
    List<CardDTO> getCustomerCardOfCardType(String customerEmailId, String cardType)
            throws EKartPaymentException;

    /**
     * Adds a new transaction.
     * @param transactionDTO Transaction details
     * @return Generated transaction ID
     * @throws EKartPaymentException if validation fails
     * @throws PayOrderFallbackException if fallback triggered
     */
    Integer addTransaction(TransactionDTO transactionDTO)
            throws EKartPaymentException, PayOrderFallbackException;

    /**
     * Authenticates a payment for a given customer.
     * @param customerEmailId Customer's email ID
     * @param transactionDTO Transaction details
     * @return Authenticated transaction details
     * @throws EKartPaymentException if authentication fails
     * @throws NoSuchAlgorithmException if hashing fails
     */
    TransactionDTO authenticatePayment(String customerEmailId, TransactionDTO transactionDTO)
            throws EKartPaymentException, NoSuchAlgorithmException;
}
