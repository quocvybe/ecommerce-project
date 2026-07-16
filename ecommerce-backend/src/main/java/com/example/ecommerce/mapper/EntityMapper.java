package com.example.ecommerce.mapper;

import com.example.ecommerce.dto.response.*;
import com.example.ecommerce.entity.*;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Static helper methods to convert entities into response DTOs.
 * Keeps controllers/services free of manual mapping boilerplate.
 */
public final class EntityMapper {

    private EntityMapper() {}

    public static UserResponse toUserResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .username(user.getUsername())
                .phone(user.getPhone())
                .address(user.getAddress())
                .role(user.getRole())
                .enabled(user.getEnabled())
                .createdAt(user.getCreatedAt())
                .build();
    }

    public static CategoryResponse toCategoryResponse(Category category) {
        return CategoryResponse.builder()
                .id(category.getId())
                .name(category.getName())
                .description(category.getDescription())
                .build();
    }

    public static ProductResponse toProductResponse(Product product, String categoryName) {
        return ProductResponse.builder()
                .id(product.getId())
                .name(product.getName())
                .description(product.getDescription())
                .price(product.getPrice())
                .quantity(product.getQuantity())
                .image(product.getImage())
                .brand(product.getBrand())
                .categoryId(product.getCategoryId())
                .categoryName(categoryName)
                .createdAt(product.getCreatedAt())
                .build();
    }

    public static CartItemResponse toCartItemResponse(CartItem item, Product product) {
        double price = product != null ? product.getPrice() : 0.0;
        return CartItemResponse.builder()
                .id(item.getId())
                .productId(item.getProductId())
                .productName(product != null ? product.getName() : "Sản phẩm không tồn tại")
                .productImage(product != null ? product.getImage() : null)
                .price(price)
                .quantity(item.getQuantity())
                .subtotal(price * item.getQuantity())
                .build();
    }

    public static OrderItemResponse toOrderItemResponse(OrderItem item, String productName, String productImage) {
        return OrderItemResponse.builder()
                .id(item.getId())
                .productId(item.getProductId())
                .productName(productName)
                .productImage(productImage)
                .quantity(item.getQuantity())
                .price(item.getPrice())
                .subtotal(item.getPrice() * item.getQuantity())
                .build();
    }

    public static OrderResponse toOrderResponse(Order order, List<OrderItemResponse> items, String username) {
        return OrderResponse.builder()
                .id(order.getId())
                .userId(order.getUserId())
                .username(username)
                .totalPrice(order.getTotalPrice())
                .receiverName(order.getReceiverName())
                .phone(order.getPhone())
                .address(order.getAddress())
                .status(order.getStatus())
                .createdAt(order.getCreatedAt())
                .items(items)
                .build();
    }

    public static List<ProductResponse> toProductResponseList(List<Product> products, java.util.Map<Long, String> categoryNames) {
        return products.stream()
                .map(p -> toProductResponse(p, categoryNames.get(p.getCategoryId())))
                .collect(Collectors.toList());
    }
}