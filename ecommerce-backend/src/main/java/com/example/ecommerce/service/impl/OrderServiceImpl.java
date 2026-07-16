package com.example.ecommerce.service.impl;

import com.example.ecommerce.dto.request.OrderRequest;
import com.example.ecommerce.dto.request.UpdateOrderStatusRequest;
import com.example.ecommerce.dto.response.OrderItemResponse;
import com.example.ecommerce.dto.response.OrderResponse;
import com.example.ecommerce.entity.*;
import com.example.ecommerce.exception.BadRequestException;
import com.example.ecommerce.exception.ResourceNotFoundException;
import com.example.ecommerce.mapper.EntityMapper;
import com.example.ecommerce.repository.CartRepository;
import com.example.ecommerce.repository.OrderRepository;
import com.example.ecommerce.repository.ProductRepository;
import com.example.ecommerce.repository.UserRepository;
import com.example.ecommerce.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * Implementation of OrderService. Checkout converts the cart into an order,
 * decrements product stock, and clears the cart.
 */
@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public OrderResponse createOrder(Long userId, OrderRequest request) {
        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new BadRequestException("Giỏ hàng trống"));

        if (cart.getItems().isEmpty()) {
            throw new BadRequestException("Giỏ hàng trống, không thể đặt hàng");
        }

        // Load products for cart items
        List<Long> productIds = cart.getItems().stream()
                .map(CartItem::getProductId).toList();
        Map<Long, Product> productMap = productRepository.findAllById(productIds).stream()
                .collect(Collectors.toMap(Product::getId, p -> p));

        double total = 0.0;
        List<OrderItem> orderItems = new ArrayList<>();

        for (CartItem ci : cart.getItems()) {
            Product product = productMap.get(ci.getProductId());
            if (product == null) {
                throw new ResourceNotFoundException("Sản phẩm không tồn tại");
            }
            if (product.getQuantity() < ci.getQuantity()) {
                throw new BadRequestException("Sản phẩm '" + product.getName() + "' chỉ còn " + product.getQuantity());
            }
            // Decrement stock
            product.setQuantity(product.getQuantity() - ci.getQuantity());
            productRepository.save(product);

            OrderItem oi = OrderItem.builder()
                    .productId(product.getId())
                    .quantity(ci.getQuantity())
                    .price(product.getPrice())
                    .build();
            orderItems.add(oi);
            total += product.getPrice() * ci.getQuantity();
        }

        Order order = Order.builder()
                .userId(userId)
                .totalPrice(total)
                .receiverName(request.getReceiverName())
                .phone(request.getPhone())
                .address(request.getAddress())
                .status(OrderStatus.PENDING)
                .items(orderItems)
                .build();
        // Link items to order (bidirectional)
        Order finalOrder = order;
        orderItems.forEach(oi -> oi.setOrder(finalOrder));

        order = orderRepository.save(order);

        // Clear cart after successful order
        cart.getItems().clear();
        cartRepository.save(cart);

        return buildOrderResponse(order);
    }

    @Override
    public List<OrderResponse> getMyOrders(Long userId) {
        return orderRepository.findByUserId(userId).stream()
                .map(this::buildOrderResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<OrderResponse> getAllOrders() {
        return orderRepository.findAll().stream()
                .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
                .map(this::buildOrderResponse)
                .collect(Collectors.toList());
    }

    @Override
    public OrderResponse getOrderById(Long id) {
        return buildOrderResponse(findOrder(id));
    }

    @Override
    @Transactional
    public OrderResponse updateOrderStatus(Long id, UpdateOrderStatusRequest request) {
        Order order = findOrder(id);
        order.setStatus(request.getStatus());
        return buildOrderResponse(orderRepository.save(order));
    }

    @Override
    public List<OrderResponse> getOrdersByStatus(OrderStatus status) {
        return orderRepository.findAll().stream()
                .filter(o -> o.getStatus() == status)
                .map(this::buildOrderResponse)
                .collect(Collectors.toList());
    }

    // ---- helpers ----

    private OrderResponse buildOrderResponse(Order order) {
        // Resolve product names/images for order items
        List<Long> productIds = order.getItems().stream()
                .map(OrderItem::getProductId).toList();
        Map<Long, Product> productMap = productRepository.findAllById(productIds).stream()
                .collect(Collectors.toMap(Product::getId, p -> p));

        List<OrderItemResponse> items = order.getItems().stream().map(oi -> {
            Product p = productMap.get(oi.getProductId());
            String name = p != null ? p.getName() : "Sản phẩm không tồn tại";
            String image = p != null ? p.getImage() : null;
            return EntityMapper.toOrderItemResponse(oi, name, image);
        }).collect(Collectors.toList());

        String username = userRepository.findById(order.getUserId())
                .map(User::getUsername).orElse(null);

        return EntityMapper.toOrderResponse(order, items, username);
    }

    private Order findOrder(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy đơn hàng"));
    }
}