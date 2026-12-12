package com.infy.ekart.customer.service;

import com.infy.ekart.customer.dto.CustomerDTO;
import com.infy.ekart.customer.dto.PasswordDTO;
import com.infy.ekart.customer.exception.EKartCustomerException;

public interface CustomerService {

    /**
     * Authenticates a customer using email and password.
     * @param emailId Customer's email
     * @param password Customer's password
     * @return CustomerDTO if authentication succeeds
     * @throws EKartCustomerException if credentials are invalid
     */
    CustomerDTO authenticateCustomer(String emailId, String password) throws EKartCustomerException;

    /**
     * Registers a new customer.
     * @param customerDTO Customer details
     * @return Registered customer's emailId
     * @throws EKartCustomerException if registration fails
     */
    String registerNewCustomer(CustomerDTO customerDTO) throws EKartCustomerException;

    /**
     * Updates customer profile details.
     * @param customerDTO Updated customer details
     * @throws EKartCustomerException if update fails
     */
    void updateProfile(CustomerDTO customerDTO) throws EKartCustomerException;

    /**
     * Changes customer password.
     * @param passwordDTO Password details (old/new)
     * @throws EKartCustomerException if change fails
     */
    void changePassword(PasswordDTO passwordDTO) throws EKartCustomerException;

    /**
     * Updates customer's shipping address.
     * @param customerEmailId Customer's email
     * @param address New shipping address
     * @throws EKartCustomerException if update fails
     */
    void updateShippingAddress(String customerEmailId, String address) throws EKartCustomerException;

    /**
     * Deletes customer's shipping address.
     * @param customerEmailId Customer's email
     * @throws EKartCustomerException if deletion fails
     */
    void deleteShippingAddress(String customerEmailId) throws EKartCustomerException;

    /**
     * Fetches customer details by email.
     * @param emailId Customer's email
     * @return CustomerDTO
     * @throws EKartCustomerException if customer not found
     */
    CustomerDTO getCustomerByEmailId(String emailId) throws EKartCustomerException;
}
