package com.infy.ekart.customer.utility;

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

import com.infy.ekart.customer.exception.EKartCustomerException;

import jakarta.validation.ConstraintViolationException;

@RestControllerAdvice
public class ExceptionControllerAdvice {

    @Autowired
    private Environment environment;

    private static final Log logger = LogFactory.getLog(ExceptionControllerAdvice.class);

    /**
     * Handles any unexpected exceptions.
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorInfo> generalExceptionHandler(Exception exception) {
        logger.error(exception.getMessage(), exception);
        ErrorInfo error = new ErrorInfo();
        error.setErrorMessage(environment.getProperty("General.EXCEPTION_MESSAGE"));
        error.setErrorCode(HttpStatus.INTERNAL_SERVER_ERROR.value());
        error.setTimestamp(LocalDateTime.now());
        return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }

    /**
     * Handles RestClient and HttpClient exceptions.
     */
    @ExceptionHandler({RestClientException.class, HttpClientErrorException.class})
    public ResponseEntity<ErrorInfo> restClientException(RestClientException exception) {
        logger.error(exception.getMessage(), exception);
        ErrorInfo error = new ErrorInfo();
        String exceptionMessage = exception.getMessage();

        if (exceptionMessage != null && !exceptionMessage.equals("Something went wrong, please check the log.")) {
            try {
                exceptionMessage = exceptionMessage.substring(
                        exceptionMessage.indexOf('{') + 1,
                        exceptionMessage.indexOf('}')
                );
                exceptionMessage = exceptionMessage.split(",")[0].split(":")[1];
                exceptionMessage = exceptionMessage.substring(
                        exceptionMessage.indexOf('"') + 1,
                        exceptionMessage.lastIndexOf('"')
                );
            } catch (Exception parseError) {
                logger.warn("Failed to parse RestClientException message: " + exceptionMessage, parseError);
            }
        }

        error.setErrorMessage(exceptionMessage);
        error.setErrorCode(HttpStatus.BAD_REQUEST.value());
        error.setTimestamp(LocalDateTime.now());
        return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
    }

    /**
     * Handles custom EKartCustomerException.
     */
    @ExceptionHandler(EKartCustomerException.class)
    public ResponseEntity<ErrorInfo> ekartExceptionHandler(EKartCustomerException exception) {
        logger.error(exception.getMessage(), exception);
        ErrorInfo error = new ErrorInfo();
        error.setErrorMessage(environment.getProperty(exception.getMessage()));
        error.setTimestamp(LocalDateTime.now());
        error.setErrorCode(HttpStatus.BAD_REQUEST.value());
        return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
    }

    /**
     * Handles validation exceptions (Bean Validation).
     */
    @ExceptionHandler({MethodArgumentNotValidException.class, ConstraintViolationException.class})
    public ResponseEntity<ErrorInfo> validationExceptionHandler(Exception exception) {
        logger.error(exception.getMessage(), exception);
        ErrorInfo errorInfo = new ErrorInfo();
        errorInfo.setErrorCode(HttpStatus.BAD_REQUEST.value());

        String errorMsg;
        if (exception instanceof MethodArgumentNotValidException ex) {
            errorMsg = ex.getBindingResult().getAllErrors().stream()
                    .map(x -> x.getDefaultMessage())
                    .collect(Collectors.joining(", "));
        } else if (exception instanceof ConstraintViolationException ex) {
            errorMsg = ex.getConstraintViolations().stream()
                    .map(x -> x.getMessage())
                    .collect(Collectors.joining(", "));
        } else {
            errorMsg = "Validation failed";
        }

        errorInfo.setErrorMessage(errorMsg);
        errorInfo.setTimestamp(LocalDateTime.now());
        return new ResponseEntity<>(errorInfo, HttpStatus.BAD_REQUEST);
    }
}
