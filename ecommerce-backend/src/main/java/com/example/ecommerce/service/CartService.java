package com.example.ecommerce.service;

import com.example.ecommerce.dto.request.CartItemRequest;
import com.example.ecommerce.dto.response.CartResponse;

/**
 * Manages the current user's shopping cart.
 */
public interface CartService {
    CartResponse getCart(Long userId);
    CartResponse addItem(Long userId, CartItemRequest request);
    CartResponse updateItem(Long userId, CartItemRequest request);
    CartResponse removeItem(Long userId, Long productId);
}