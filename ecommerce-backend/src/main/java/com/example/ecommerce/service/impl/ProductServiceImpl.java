package com.example.ecommerce.service.impl;

import com.example.ecommerce.dto.PageResponse;
import com.example.ecommerce.dto.request.ProductFilterRequest;
import com.example.ecommerce.dto.request.ProductRequest;
import com.example.ecommerce.dto.response.ProductResponse;
import com.example.ecommerce.entity.Category;
import com.example.ecommerce.entity.Product;
import com.example.ecommerce.exception.ResourceNotFoundException;
import com.example.ecommerce.mapper.EntityMapper;
import com.example.ecommerce.repository.CategoryRepository;
import com.example.ecommerce.repository.ProductRepository;
import com.example.ecommerce.service.ProductService;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * Implementation of ProductService with dynamic filtering via Specification.
 */
@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    @Override
    public PageResponse<ProductResponse> getProducts(ProductFilterRequest filter) {
        // Build dynamic specification
        Specification<Product> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            if (StringUtils.hasText(filter.getKeyword())) {
                predicates.add(cb.like(
                        cb.lower(root.get("name")),
                        "%" + filter.getKeyword().toLowerCase() + "%"));
            }
            if (filter.getCategoryId() != null) {
                predicates.add(cb.equal(root.get("categoryId"), filter.getCategoryId()));
            }
            if (filter.getMinPrice() != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("price"), filter.getMinPrice()));
            }
            if (filter.getMaxPrice() != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("price"), filter.getMaxPrice()));
            }
            return cb.and(predicates.toArray(new Predicate[0]));
        };

        // Sorting
        String sortBy = (filter.getSortBy() != null) ? filter.getSortBy() : "createdAt";
        String sortDir = (filter.getSortDir() != null) ? filter.getSortDir() : "desc";
        Sort sort = sortDir.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(filter.getPage(), filter.getSize(), sort);
        Page<Product> page = productRepository.findAll(spec, pageable);

        // Resolve category names in a single query
        List<Long> categoryIds = page.getContent().stream()
                .map(Product::getCategoryId).distinct().toList();
        Map<Long, String> categoryNames = categoryRepository.findAllById(categoryIds).stream()
                .collect(Collectors.toMap(Category::getId, Category::getName));

        List<ProductResponse> content = page.getContent().stream()
                .map(p -> EntityMapper.toProductResponse(p, categoryNames.get(p.getCategoryId())))
                .collect(Collectors.toList());

        return PageResponse.<ProductResponse>builder()
                .content(content)
                .page(page.getNumber())
                .size(page.getSize())
                .totalElements(page.getTotalElements())
                .totalPages(page.getTotalPages())
                .last(page.isLast())
                .build();
    }

    @Override
    public ProductResponse getProductById(Long id) {
        Product product = findProduct(id);
        String categoryName = categoryRepository.findById(product.getCategoryId())
                .map(Category::getName).orElse(null);
        return EntityMapper.toProductResponse(product, categoryName);
    }

    @Override
    @Transactional
    public ProductResponse createProduct(ProductRequest request) {
        validateCategory(request.getCategoryId());
        Product product = Product.builder()
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .quantity(request.getQuantity())
                .image(request.getImage())
                .brand(request.getBrand())
                .categoryId(request.getCategoryId())
                .build();
        return EntityMapper.toProductResponse(
                productRepository.save(product), resolveCategoryName(request.getCategoryId()));
    }

    @Override
    @Transactional
    public ProductResponse updateProduct(Long id, ProductRequest request) {
        Product product = findProduct(id);
        validateCategory(request.getCategoryId());
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setQuantity(request.getQuantity());
        product.setImage(request.getImage());
        product.setBrand(request.getBrand());
        product.setCategoryId(request.getCategoryId());
        return EntityMapper.toProductResponse(
                productRepository.save(product), resolveCategoryName(request.getCategoryId()));
    }

    @Override
    @Transactional
    public void deleteProduct(Long id) {
        Product product = findProduct(id);
        productRepository.delete(product);
    }

    private void validateCategory(Long categoryId) {
        if (!categoryRepository.existsById(categoryId)) {
            throw new ResourceNotFoundException("Danh mục không tồn tại");
        }
    }

    private String resolveCategoryName(Long categoryId) {
        return categoryRepository.findById(categoryId).map(Category::getName).orElse(null);
    }

    private Product findProduct(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy sản phẩm"));
    }
}