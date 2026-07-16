package com.example.ecommerce.dto.response;

import lombok.*;

/**
 * Admin dashboard summary statistics.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardResponse {
    private Long totalProducts;
    private Long totalUsers;
    private Long totalOrders;
    private Double totalRevenue;
}