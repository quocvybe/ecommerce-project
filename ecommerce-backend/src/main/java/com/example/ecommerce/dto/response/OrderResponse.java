package com.example.ecommerce.dto.response;

import com.example.ecommerce.entity.OrderStatus;
import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Full order representation returned to clients.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderResponse {
    private Long id;
    private Long userId;
    private String username; // owner username (for admin view)
    private Double totalPrice;
    private String receiverName;
    private String phone;
    private String address;
    private OrderStatus status;
    private LocalDateTime createdAt;
    private List<OrderItemResponse> items;
}