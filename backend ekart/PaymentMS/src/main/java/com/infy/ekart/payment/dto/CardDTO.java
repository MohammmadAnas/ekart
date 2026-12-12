package com.infy.ekart.payment.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

@JsonIgnoreProperties(ignoreUnknown = true)
public class CardDTO {

    private Integer cardId;

    @Pattern(regexp = "(CREDIT_CARD|DEBIT_CARD)", message = "{invalid.cardType}")
    private String cardType;

    @Pattern(regexp = "\\d{16}", message = "{invalid.cardNumber}")
    @NotNull(message = "{transaction.cardnumber.notpresent}")
    private String cardNumber;

    @Pattern(regexp = "(?=.*[A-Za-z])[A-Za-z ]{1,50}", message = "{invalid.name}")
    private String nameOnCard;

    private String hashedCvv;

    @NotNull(message = "{transaction.cvv.notpresent}")
    @Min(value = 100, message = "{invalid.cvv}")
    @Max(value = 999, message = "{invalid.cvv}")
    private Integer cvv;

    private String expiryDate;

    @Email(message = "{invalid.emailId}")
    private String customerEmailId;

    // Getters and Setters
    public Integer getCardId() { return cardId; }
    public void setCardId(Integer cardId) { this.cardId = cardId; }

    public String getCardType() { return cardType; }
    public void setCardType(String cardType) { this.cardType = cardType; }

    public String getCardNumber() { return cardNumber; }
    public void setCardNumber(String cardNumber) { this.cardNumber = cardNumber; }

    public String getNameOnCard() { return nameOnCard; }
    public void setNameOnCard(String nameOnCard) { this.nameOnCard = nameOnCard; }

    public String getHashedCvv() { return hashedCvv; }
    public void setHashedCvv(String hashedCvv) { this.hashedCvv = hashedCvv; }

    public Integer getCvv() { return cvv; }
    public void setCvv(Integer cvv) { this.cvv = cvv; }

    public String getExpiryDate() { return expiryDate; }
    public void setExpiryDate(String expiryDate) { this.expiryDate = expiryDate; }

    public String getCustomerEmailId() { return customerEmailId; }
    public void setCustomerEmailId(String customerEmailId) { this.customerEmailId = customerEmailId; }
}
