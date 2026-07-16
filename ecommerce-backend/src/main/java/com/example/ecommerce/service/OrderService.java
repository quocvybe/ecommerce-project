package com.example.ecommerce.service;

import com.example.ecommerce.dto.request.OrderRequest;
import com.example.ecommerce.dto.request.UpdateOrderStatusRequest;
import com.example.ecommerce.dto.response.OrderResponse;
import com.example.ecommerce.entity.OrderStatus;

import java.util.List;

/**
 * Manages order placement and admin order operations.
 */
public interface OrderService {
    OrderResponse createOrder(Long userId, OrderRequest request);
    List<OrderResponse> getMyOrders(Long userId);
    List<OrderResponse> getAllOrders();
    OrderResponse getOrderById(Long id);
    OrderResponse updateOrderStatus(Long id, UpdateOrderStatusRequest request);
    List<OrderResponse> getOrdersByStatus(OrderStatus status);
}