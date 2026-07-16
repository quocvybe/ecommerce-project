package com.example.ecommerce.dto.response;

import lombok.*;

import java.time.LocalDateTime;

/**
 * Product data returned to clients, including category name.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductResponse {
    private Long id;
    private String name;
    private String description;
    private Double price;
    private Integer quantity;
    private String image;
    private String brand;
    private Long categoryId;
    private String categoryName;
    private LocalDateTime createdAt;
}