package com.example.ecommerce.dto.response;

import lombok.*;

/**
 * Category data returned to clients.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoryResponse {
    private Long id;
    private String name;
    private String description;
}