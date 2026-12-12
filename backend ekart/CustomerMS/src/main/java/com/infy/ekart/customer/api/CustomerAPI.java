package com.infy.ekart.customer.api;

import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import com.infy.ekart.customer.dto.CustomerDTO;
import com.infy.ekart.customer.dto.LoginDTO;
import com.infy.ekart.customer.dto.PasswordDTO;
import com.infy.ekart.customer.exception.EKartCustomerException;
import com.infy.ekart.customer.service.CustomerService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Pattern;

@CrossOrigin
@RestController
@Validated
@RequestMapping(value = "/customer-api")
public class CustomerAPI {

    @Autowired
    private CustomerService customerService;

    @Autowired
    private RestTemplate template;

    @Autowired
    private Environment environment;

    private static final Log logger = LogFactory.getLog(CustomerAPI.class);

    @PostMapping(value = "/login")
    public ResponseEntity<CustomerDTO> authenticateCustomer(@Valid @RequestBody LoginDTO loginDTO)
            throws EKartCustomerException {

        logger.info("CUSTOMER TRYING TO LOGIN, VALIDATING CREDENTIALS. CUSTOMER EMAIL ID: " + loginDTO.getEmailId());
        CustomerDTO customerDTOFromDB = customerService.authenticateCustomer(loginDTO.getEmailId(), loginDTO.getPassword());
        logger.info("CUSTOMER LOGIN SUCCESS, CUSTOMER EMAIL : " + customerDTOFromDB.getEmailId());
        return new ResponseEntity<>(customerDTOFromDB, HttpStatus.OK);
    }

    @PostMapping(value = "/register")
    public ResponseEntity<String> registerCustomer(@Valid @RequestBody CustomerDTO customerDTO)
            throws EKartCustomerException {

        logger.info("CUSTOMER TRYING TO REGISTER. CUSTOMER EMAIL ID: " + customerDTO.getEmailId());
        String registeredWithEmailID = customerService.registerNewCustomer(customerDTO);
        registeredWithEmailID = environment.getProperty("CustomerAPI.CUSTOMER_REGISTRATION_SUCCESS") + registeredWithEmailID;
        return new ResponseEntity<>(registeredWithEmailID, HttpStatus.OK);
    }

    @PutMapping(value = "/customer/updateProfile")
    public ResponseEntity<String> updateProfile(@Valid @RequestBody CustomerDTO customerDTO)
            throws EKartCustomerException {
        logger.info("CUSTOMER TRYING TO UPDATE PROFILE. CUSTOMER EMAIL ID: " + customerDTO.getEmailId());
        customerService.updateProfile(customerDTO);
        String successMessage = environment.getProperty("CustomerAPI.CUSTOMER_DETAILS_UPDATION_SUCCESS");
        return new ResponseEntity<>(successMessage, HttpStatus.OK);
    }

    @PutMapping(value = "/customer/changePassword")
    public ResponseEntity<String> changePassword(@Valid @RequestBody PasswordDTO passwordDTO)
            throws EKartCustomerException {
        logger.info("CUSTOMER TRYING TO CHANGE PASSWORD. CUSTOMER EMAIL ID: " + passwordDTO.getEmailId());
        customerService.changePassword(passwordDTO);
        String successMessage = environment.getProperty("CustomerAPI.CUSTOMER_PASSWORD_CHANGE_SUCCESS");
        return new ResponseEntity<>(successMessage, HttpStatus.OK);
    }

    @PutMapping(value = "/customer/{customerEmailId:.+}/address")
    public ResponseEntity<String> updateShippingAddress(
            @Pattern(regexp = "[a-zA-Z0-9._]+@[a-zA-Z]{2,}\\.[a-zA-Z][a-zA-Z.]+", message = "{invalid.email.format}")
            @PathVariable("customerEmailId") String customerEmailId,
            @RequestBody String address) throws EKartCustomerException {

        customerService.updateShippingAddress(customerEmailId, address);
        String modificationSuccessMsg = environment.getProperty("CustomerAPI.UPDATE_ADDRESS_SUCCESS");
        return new ResponseEntity<>(modificationSuccessMsg, HttpStatus.OK);
    }

    @DeleteMapping(value = "/customer/{customerEmailId:.+}")
    public ResponseEntity<String> deleteShippingAddress(
            @Pattern(regexp = "[a-zA-Z0-9._]+@[a-zA-Z]{2,}\\.[a-zA-Z][a-zA-Z.]+", message = "{invalid.email.format}")
            @PathVariable("customerEmailId") String customerEmailId)
            throws EKartCustomerException {

        customerService.deleteShippingAddress(customerEmailId);
        String modificationSuccessMsg = environment.getProperty("CustomerAPI.CUSTOMER_ADDRESS_DELETED_SUCCESS");
        return new ResponseEntity<>(modificationSuccessMsg, HttpStatus.OK);
    }

    @GetMapping("/customer/{emailId}")
    public ResponseEntity<CustomerDTO> getCustomer(@PathVariable String emailId) throws EKartCustomerException {
        CustomerDTO customerDTO = customerService.getCustomerByEmailId(emailId);
        return new ResponseEntity<>(customerDTO, HttpStatus.OK);
    }
}
