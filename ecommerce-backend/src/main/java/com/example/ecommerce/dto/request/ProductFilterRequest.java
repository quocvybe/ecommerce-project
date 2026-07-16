package com.example.ecommerce.dto.request;

import lombok.*;

/**
 * Filter/sort/pagination parameters for product listing.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductFilterRequest {
    private String keyword;        // search by name
    private Long categoryId;       // filter by category
    private Double minPrice;       // price range
    private Double maxPrice;
    private String sortBy;         // "price" or "createdAt"
    private String sortDir;        // "asc" or "desc"
    @Builder.Default
    private int page = 0;          // zero-based page index
    @Builder.Default
    private int size = 12;         // page size
}