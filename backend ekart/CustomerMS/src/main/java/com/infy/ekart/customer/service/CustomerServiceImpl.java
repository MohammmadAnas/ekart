package com.infy.ekart.customer.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.infy.ekart.customer.dto.CustomerDTO;
import com.infy.ekart.customer.dto.PasswordDTO;
import com.infy.ekart.customer.entity.Customer;
import com.infy.ekart.customer.exception.EKartCustomerException;
import com.infy.ekart.customer.repository.CustomerRepository;
import com.infy.ekart.customer.utility.JwtUtil;

import jakarta.transaction.Transactional;

@Service("customerService")
@Transactional
public class CustomerServiceImpl implements CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    @Override
    public void updateProfile(CustomerDTO customerDTO) throws EKartCustomerException {
        Customer customer = customerRepository.findById(customerDTO.getEmailId().toLowerCase())
                .orElseThrow(() -> new EKartCustomerException("CustomerService.CUSTOMER_NOT_FOUND"));

        customer.setName(customerDTO.getName());
        customer.setPassword(passwordEncoder.encode(customerDTO.getPassword())); // hash before saving
        customer.setPhoneNumber(customerDTO.getPhoneNumber());
        customer.setAddress(customerDTO.getAddress());
    }

    @Override
    public void changePassword(PasswordDTO passwordDTO) throws EKartCustomerException {
        Customer customer = customerRepository.findById(passwordDTO.getEmailId().toLowerCase())
                .orElseThrow(() -> new EKartCustomerException("CustomerService.CUSTOMER_NOT_FOUND"));

        if (passwordEncoder.matches(passwordDTO.getPassword(), customer.getPassword())) {
            customer.setPassword(passwordEncoder.encode(passwordDTO.getNewPassword()));
        } else {
            throw new EKartCustomerException("CustomerService.INVALID_CURRENT_PASSWORD");
        }
    }

    @Override
    public CustomerDTO authenticateCustomer(String emailId, String password) throws EKartCustomerException {
        Customer customer = customerRepository.findById(emailId.toLowerCase())
                .orElseThrow(() -> new EKartCustomerException("CustomerService.CUSTOMER_NOT_FOUND"));

        if (!passwordEncoder.matches(password, customer.getPassword())) {
            throw new EKartCustomerException("CustomerService.INVALID_CREDENTIALS");
        }

        String token = jwtUtil.generateToken(customer.getEmailId());

        CustomerDTO customerDTO = new CustomerDTO();
        customerDTO.setToken(token);
        customerDTO.setEmailId(customer.getEmailId());
        customerDTO.setName(customer.getName());
        customerDTO.setPhoneNumber(customer.getPhoneNumber());
        customerDTO.setAddress(customer.getAddress());

        return customerDTO;
    }

    @Override
    public String registerNewCustomer(CustomerDTO customerDTO) throws EKartCustomerException {
        boolean emailAvailable = customerRepository.findById(customerDTO.getEmailId().toLowerCase()).isEmpty();
        boolean phoneAvailable = customerRepository.findByPhoneNumber(customerDTO.getPhoneNumber()).isEmpty();

        if (!emailAvailable) {
            throw new EKartCustomerException("CustomerService.EMAIL_ID_ALREADY_IN_USE");
        }
        if (!phoneAvailable) {
            throw new EKartCustomerException("CustomerService.PHONE_NUMBER_ALREADY_IN_USE");
        }

        Customer customer = new Customer();
        customer.setEmailId(customerDTO.getEmailId().toLowerCase());
        customer.setName(customerDTO.getName());
        customer.setPassword(passwordEncoder.encode(customerDTO.getPassword())); // hash password
        customer.setPhoneNumber(customerDTO.getPhoneNumber());
        customer.setAddress(customerDTO.getAddress());

        customerRepository.save(customer);
        return customer.getEmailId();
    }

    @Override
    public void updateShippingAddress(String customerEmailId, String address) throws EKartCustomerException {
        Customer customer = customerRepository.findById(customerEmailId.toLowerCase())
                .orElseThrow(() -> new EKartCustomerException("CustomerService.CUSTOMER_NOT_FOUND"));
        customer.setAddress(address);
    }

    @Override
    public void deleteShippingAddress(String customerEmailId) throws EKartCustomerException {
        Customer customer = customerRepository.findById(customerEmailId.toLowerCase())
                .orElseThrow(() -> new EKartCustomerException("CustomerService.CUSTOMER_NOT_FOUND"));
        customer.setAddress(null);
    }

    @Override
    public CustomerDTO getCustomerByEmailId(String emailId) throws EKartCustomerException {
        Customer customer = customerRepository.findById(emailId.toLowerCase())
                .orElseThrow(() -> new EKartCustomerException("CustomerService.CUSTOMER_NOT_FOUND"));

        CustomerDTO customerDTO = new CustomerDTO();
        customerDTO.setEmailId(customer.getEmailId());
        customerDTO.setName(customer.getName());
        customerDTO.setPhoneNumber(customer.getPhoneNumber());
        customerDTO.setAddress(customer.getAddress());

        return customerDTO;
    }
}
