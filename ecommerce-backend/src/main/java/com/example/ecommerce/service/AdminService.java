package com.example.ecommerce.service;

import com.example.ecommerce.dto.response.DashboardResponse;

/**
 * Provides admin dashboard statistics.
 */
public interface AdminService {
    DashboardResponse getDashboard();
}