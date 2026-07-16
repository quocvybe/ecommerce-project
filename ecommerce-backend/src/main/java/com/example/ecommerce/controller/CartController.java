package com.example.ecommerce.controller;

import com.example.ecommerce.dto.ApiResponse;
import com.example.ecommerce.dto.request.CartItemRequest;
import com.example.ecommerce.dto.response.CartResponse;
import com.example.ecommerce.service.CartService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Cart endpoints for the authenticated user.
 */
@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @GetMapping
    public ResponseEntity<ApiResponse<CartResponse>> getCart() {
        Long userId = com.example.ecommerce.util.SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.success(cartService.getCart(userId)));
    }

    @PostMapping("/add")
    public ResponseEntity<ApiResponse<CartResponse>> addItem(@Valid @RequestBody CartItemRequest request) {
        Long userId = com.example.ecommerce.util.SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.success(
                "Đã thêm vào giỏ hàng", cartService.addItem(userId, request)));
    }

    @PutMapping("/update")
    public ResponseEntity<ApiResponse<CartResponse>> updateItem(@Valid @RequestBody CartItemRequest request) {
        Long userId = com.example.ecommerce.util.SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.success(
                "Cập nhật giỏ hàng thành công", cartService.updateItem(userId, request)));
    }

    @DeleteMapping("/remove/{productId}")
    public ResponseEntity<ApiResponse<CartResponse>> removeItem(@PathVariable Long productId) {
        Long userId = com.example.ecommerce.util.SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.success(
                "Đã xóa sản phẩm khỏi giỏ hàng", cartService.removeItem(userId, productId)));
    }
}