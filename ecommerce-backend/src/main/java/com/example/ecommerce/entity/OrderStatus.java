package com.example.ecommerce.entity;

/**
 * Order status lifecycle.
 */
public enum OrderStatus {
    PENDING,    // Chờ xác nhận
    SHIPPING,   // Đang giao
    DELIVERED,  // Đã giao
    CANCELLED   // Đã hủy
}