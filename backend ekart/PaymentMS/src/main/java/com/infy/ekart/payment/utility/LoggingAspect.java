package com.infy.ekart.payment.utility;

import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.aspectj.lang.annotation.AfterThrowing;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;

@Component
@Aspect
public class LoggingAspect {

    private static final Log logger = LogFactory.getLog(LoggingAspect.class);

    /**
     * Logs exceptions thrown from any service implementation class in the payment module.
     *
     * @param exception the exception thrown
     */
    @AfterThrowing(
        pointcut = "execution(* com.infy.ekart.payment.service.*Impl.*(..))",
        throwing = "exception"
    )
    public void logExceptionFromService(Exception exception) {
        logger.error("Exception in Payment Service: " + exception.getMessage(), exception);
    }
}
