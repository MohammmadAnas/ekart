package com.infy.ekart.customer.utility;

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
     * Logs exceptions thrown from any service implementation class.
     * Pointcut: all methods in classes ending with *Impl inside com.infy.ekart.customer.service package.
     *
     * @param exception the exception thrown
     */
    @AfterThrowing(
        pointcut = "execution(* com.infy.ekart.customer.service.*Impl.*(..))",
        throwing = "exception"
    )
    public void logExceptionFromService(Exception exception) {
        logger.error("Exception in service layer: " + exception.getMessage(), exception);
    }
}
