package com.infy.ekart.payment.utility;

import java.time.LocalDateTime;
import java.util.stream.Collectors;

import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClientException;

import com.infy.ekart.payment.exception.EKartPaymentException;

import jakarta.validation.ConstraintViolationException;

@RestControllerAdvice
public class ExceptionControllerAdvice {

    @Autowired
    private Environment environment;

    private static final Log LOGGER = LogFactory.getLog(ExceptionControllerAdvice.class);

    /**
     * Handles all uncaught exceptions.
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorInfo> generalExceptionHandler(Exception exception) {
        LOGGER.error(exception.getMessage(), exception);
        ErrorInfo error = new ErrorInfo();
        error.setErrorMessage(environment.getProperty("General.EXCEPTION_MESSAGE"));
        error.setErrorCode(HttpStatus.INTERNAL_SERVER_ERROR.value());
        error.setTimestamp(LocalDateTime.now());
        return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }

    /**
     * Handles RestClient-related exceptions.
     */
    @ExceptionHandler({RestClientException.class, HttpClientErrorException.class})
    public ResponseEntity<ErrorInfo> restClientException(RestClientException exception) {
        LOGGER.error(exception.getMessage(), exception);
        ErrorInfo error = new ErrorInfo();
        String errorMessage = exception.getMessage();

        if (!"Something went wrong, please check the log.".equals(errorMessage)) {
            errorMessage = errorMessage.substring(errorMessage.indexOf('{') + 1, errorMessage.indexOf('}'));
            errorMessage = errorMessage.split(",")[0].split(":")[1];
            errorMessage = errorMessage.substring(errorMessage.indexOf('"') + 1, errorMessage.lastIndexOf('"'));
        }

        error.setErrorMessage(errorMessage);
        error.setErrorCode(HttpStatus.BAD_REQUEST.value());
        error.setTimestamp(LocalDateTime.now());
        return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
    }

    /**
     * Handles custom EKartPaymentException.
     */
    @ExceptionHandler(EKartPaymentException.class)
    public ResponseEntity<ErrorInfo> ekartExceptionHandler(EKartPaymentException exception) {
        LOGGER.error(exception.getMessage(), exception);
        ErrorInfo error = new ErrorInfo();
        error.setErrorMessage(environment.getProperty(exception.getMessage()));
        error.setTimestamp(LocalDateTime.now());
        error.setErrorCode(HttpStatus.BAD_REQUEST.value());
        return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
    }

    /**
     * Handles validation exceptions (method argument and constraint violations).
     */
    @ExceptionHandler({MethodArgumentNotValidException.class, ConstraintViolationException.class})
    public ResponseEntity<ErrorInfo> validationExceptionHandler(Exception exception) {
        LOGGER.error(exception.getMessage(), exception);
        ErrorInfo errorInfo = new ErrorInfo();
        errorInfo.setErrorCode(HttpStatus.BAD_REQUEST.value());

        String errorMsg;
        if (exception instanceof MethodArgumentNotValidException ex) {
            errorMsg = ex.getBindingResult().getAllErrors().stream()
                    .map(x -> x.getDefaultMessage())
                    .collect(Collectors.joining(", "));
        } else {
            ConstraintViolationException ex = (ConstraintViolationException) exception;
            errorMsg = ex.getConstraintViolations().stream()
                    .map(x -> x.getMessage())
                    .collect(Collectors.joining(", "));
        }

        errorInfo.setErrorMessage(errorMsg);
        errorInfo.setTimestamp(LocalDateTime.now());
        return new ResponseEntity<>(errorInfo, HttpStatus.BAD_REQUEST);
    }
}
