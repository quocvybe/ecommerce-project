package com.example.ecommerce.service.impl;

import com.example.ecommerce.dto.request.CartItemRequest;
import com.example.ecommerce.dto.response.CartItemResponse;
import com.example.ecommerce.dto.response.CartResponse;
import com.example.ecommerce.entity.Cart;
import com.example.ecommerce.entity.CartItem;
import com.example.ecommerce.entity.Product;
import com.example.ecommerce.exception.BadRequestException;
import com.example.ecommerce.exception.ResourceNotFoundException;
import com.example.ecommerce.mapper.EntityMapper;
import com.example.ecommerce.repository.CartRepository;
import com.example.ecommerce.repository.ProductRepository;
import com.example.ecommerce.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

/**
 * Implementation of CartService. Each user has exactly one cart.
 */
@Service
@RequiredArgsConstructor
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final ProductRepository productRepository;

    @Override
    public CartResponse getCart(Long userId) {
        Cart cart = getOrCreateCart(userId);
        return buildCartResponse(cart);
    }

    @Override
    @Transactional
    public CartResponse addItem(Long userId, CartItemRequest request) {
        Cart cart = getOrCreateCart(userId);
        Product product = findProduct(request.getProductId());

        // Validate stock
        if (product.getQuantity() < request.getQuantity()) {
            throw new BadRequestException("Sản phẩm '" + product.getName() + "' chỉ còn " + product.getQuantity());
        }

        // If item already exists, increase quantity
        Optional<CartItem> existing = cart.getItems().stream()
                .filter(i -> i.getProductId().equals(request.getProductId()))
                .findFirst();

        if (existing.isPresent()) {
            CartItem item = existing.get();
            int newQty = item.getQuantity() + request.getQuantity();
            if (product.getQuantity() < newQty) {
                throw new BadRequestException("Sản phẩm '" + product.getName() + "' chỉ còn " + product.getQuantity());
            }
            item.setQuantity(newQty);
        } else {
            CartItem item = CartItem.builder()
                    .cart(cart)
                    .productId(product.getId())
                    .quantity(request.getQuantity())
                    .build();
            cart.getItems().add(item);
        }
        return buildCartResponse(cartRepository.save(cart));
    }

    @Override
    @Transactional
    public CartResponse updateItem(Long userId, CartItemRequest request) {
        Cart cart = getOrCreateCart(userId);
        Product product = findProduct(request.getProductId());

        CartItem item = cart.getItems().stream()
                .filter(i -> i.getProductId().equals(request.getProductId()))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Sản phẩm không có trong giỏ hàng"));

        if (product.getQuantity() < request.getQuantity()) {
            throw new BadRequestException("Sản phẩm '" + product.getName() + "' chỉ còn " + product.getQuantity());
        }
        item.setQuantity(request.getQuantity());
        return buildCartResponse(cartRepository.save(cart));
    }

    @Override
    @Transactional
    public CartResponse removeItem(Long userId, Long productId) {
        Cart cart = getOrCreateCart(userId);
        cart.getItems().removeIf(i -> i.getProductId().equals(productId));
        return buildCartResponse(cartRepository.save(cart));
    }

    // ---- helpers ----

    private Cart getOrCreateCart(Long userId) {
        return cartRepository.findByUserId(userId)
                .orElseGet(() -> cartRepository.save(Cart.builder().userId(userId).items(new ArrayList<>()).build()));
    }

    private CartResponse buildCartResponse(Cart cart) {
        double total = 0.0;
        int totalItems = 0;
        List<CartItemResponse> items = new ArrayList<>();
        for (CartItem item : cart.getItems()) {
            Product product = productRepository.findById(item.getProductId()).orElse(null);
            CartItemResponse cir = EntityMapper.toCartItemResponse(item, product);
            items.add(cir);
            total += cir.getSubtotal();
            totalItems += item.getQuantity();
        }
        return CartResponse.builder()
                .id(cart.getId())
                .items(items)
                .totalPrice(total)
                .totalItems(totalItems)
                .build();
    }

    private Product findProduct(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy sản phẩm"));
    }
}