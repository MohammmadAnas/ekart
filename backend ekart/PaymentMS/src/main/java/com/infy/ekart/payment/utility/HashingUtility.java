package com.infy.ekart.payment.utility;

import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

/**
 * Utility class for hashing sensitive data (passwords, PINs, CVV).
 * Provides a one-way hash using SHA-256.
 *
 * @author ETA_JAVA
 */
public class HashingUtility {

    /**
     * Hashes the given input string using SHA-256.
     *
     * @param data Input string to hash
     * @return Hexadecimal string representation of the hash
     * @throws NoSuchAlgorithmException if SHA-256 algorithm is not available
     */
    public static String getHashValue(String data) throws NoSuchAlgorithmException {
        // Create MessageDigest instance for SHA-256
        MessageDigest md = MessageDigest.getInstance("SHA-256");

        // Update digest with input data
        md.update(data.getBytes());

        // Perform hashing
        byte[] byteData = md.digest();

        // Convert byte array into hex string
        StringBuilder hexString = new StringBuilder();
        for (byte b : byteData) {
            String hex = Integer.toHexString(0xff & b);
            if (hex.length() == 1) {
                hexString.append('0');
            }
            hexString.append(hex);
        }

        return hexString.toString();
    }
}
