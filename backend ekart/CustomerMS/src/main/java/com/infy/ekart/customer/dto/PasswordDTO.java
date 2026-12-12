package com.infy.ekart.customer.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

public class PasswordDTO {

    @NotNull(message = "{email.absent}")
    @Pattern(
        regexp = "[a-zA-Z0-9._]+@[a-zA-Z]{2,}\\.[a-zA-Z][a-zA-Z.]+",
        message = "{invalid.email.format}"
    )
    private String emailId;

    @NotNull(message = "{password.absent}")
    @Pattern(regexp = ".*[A-Z]+.*", message = "{invalid.password.format.uppercase}")
    @Pattern(regexp = ".*[a-z]+.*", message = "{invalid.password.format.lowercase}")
    @Pattern(regexp = ".*[0-9]+.*", message = "{invalid.password.format.number}")
    @Pattern(regexp = ".*[^a-zA-Z0-9].*", message = "{invalid.password.format.specialcharacter}")
    private String password;

    @NotNull(message = "{password.absent}")
    @Pattern(regexp = ".*[A-Z]+.*", message = "{invalid.password.format.uppercase}")
    @Pattern(regexp = ".*[a-z]+.*", message = "{invalid.password.format.lowercase}")
    @Pattern(regexp = ".*[0-9]+.*", message = "{invalid.password.format.number}")
    @Pattern(regexp = ".*[^a-zA-Z0-9].*", message = "{invalid.password.format.specialcharacter}")
    private String newPassword;

    public String getEmailId() {
        return emailId;
    }
    public void setEmailId(String emailId) {
        this.emailId = emailId;
    }

    public String getPassword() {
        return password;
    }
    public void setPassword(String password) {
        this.password = password;
    }

    public String getNewPassword() {
        return newPassword;
    }
    public void setNewPassword(String newPassword) {
        this.newPassword = newPassword;
    }

    @Override
    public String toString() {
        return "PasswordDTO [emailId=" + emailId +
               ", password=" + password +
               ", newPassword=" + newPassword + "]";
    }
}
