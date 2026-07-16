package com.example.ecommerce.exception;

/**
 * Thrown for invalid business operations (e.g. duplicate, insufficient stock).
 */
public class BadRequestException extends RuntimeException {
    public BadRequestException(String message) {
        super(message);
    }
}