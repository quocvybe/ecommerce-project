package com.example.ecommerce.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

/**
 * Request payload for creating/updating a category.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoryRequest {
    @NotBlank(message = "Tên danh mục không được để trống")
    private String name;
    private String description;
}