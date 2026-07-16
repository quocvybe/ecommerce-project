package com.example.ecommerce.dto.response;

import lombok.*;

import java.util.List;

/**
 * Full cart representation returned to clients.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CartResponse {
    private Long id;
    private List<CartItemResponse> items;
    private Double totalPrice;
    private Integer totalItems;
}