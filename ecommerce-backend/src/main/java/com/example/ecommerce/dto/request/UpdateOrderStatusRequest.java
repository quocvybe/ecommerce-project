package com.example.ecommerce.dto.request;

import com.example.ecommerce.entity.OrderStatus;
import jakarta.validation.constraints.NotNull;
import lombok.*;

/**
 * Request payload for admin to update an order's status.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateOrderStatusRequest {
    @NotNull(message = "Trạng thái không được để trống")
    private OrderStatus status;
}