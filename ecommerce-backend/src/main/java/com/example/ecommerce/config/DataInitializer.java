package com.example.ecommerce.config;

import com.example.ecommerce.entity.*;
import com.example.ecommerce.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

/**
 * Seeds the database with sample data on first run:
 * 1 admin, 5 users, 10 categories, 30 products, and a few orders.
 */
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final CartRepository cartRepository;
    private final OrderRepository orderRepository;
    private final PasswordEncoder passwordEncoder;

    private final Random random = new Random();

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) {
            return; // already seeded
        }

        // ---- Users ----
        User admin = User.builder()
                .fullName("Quản Trị Viên")
                .email("admin@gmail.com")
                .username("admin")
                .password(passwordEncoder.encode("admin123"))
                .phone("0900000000")
                .address("Hà Nội")
                .role(Role.ROLE_ADMIN)
                .enabled(true)
                .build();
        userRepository.save(admin);

        String[] userNames = {"nguyenvan", "tranthi", "lehoang", "phamminh", "dangthuy"};
        String[] fullNames = {"Nguyễn Văn A", "Trần Thị B", "Lê Hoàng C", "Phạm Minh D", "Đặng Thúy E"};
        String[] emails = {"user1@gmail.com", "user2@gmail.com", "user3@gmail.com", "user4@gmail.com", "user5@gmail.com"};
        List<User> users = new ArrayList<>();
        for (int i = 0; i < userNames.length; i++) {
            User u = User.builder()
                    .fullName(fullNames[i])
                    .email(emails[i])
                    .username(userNames[i])
                    .password(passwordEncoder.encode("user123"))
                    .phone("091000000" + i)
                    .address("TP. Hồ Chí Minh")
                    .role(Role.ROLE_USER)
                    .enabled(true)
                    .build();
            users.add(userRepository.save(u));
        }

        // ---- Categories ----
        String[] catNames = {
                "Điện thoại", "Laptop", "Thời trang nam", "Thời trang nữ",
                "Giày dép", "Đồng hồ", "Mỹ phẩm", "Đồ gia dụng",
                "Sách", "Đồ chơi"
        };
        List<Category> categories = new ArrayList<>();
        for (String name : catNames) {
            Category c = Category.builder()
                    .name(name)
                    .description("Danh mục " + name)
                    .build();
            categories.add(categoryRepository.save(c));
        }

        // ---- Products (30) ----
        String[] brands = {"Apple", "Samsung", "Nike", "Adidas", "Xiaomi", "Sony", "LG", "Zara", "Gucci", "Casio"};
        List<Product> products = new ArrayList<>();
        for (int i = 1; i <= 30; i++) {
            Category cat = categories.get(i % categories.size());
            String brand = brands[i % brands.length];
            Product p = Product.builder()
                    .name("Sản phẩm " + i + " - " + cat.getName())
                    .description("Mô tả chi tiết cho sản phẩm " + i + ". Chất lượng cao, bảo hành chính hãng.")
                    .price(100000.0 + random.nextInt(50) * 50000.0)
                    .quantity(random.nextInt(50) + 5)
                    .image("https://picsum.photos/seed/product" + i + "/400/400")
                    .brand(brand)
                    .categoryId(cat.getId())
                    .build();
            products.add(productRepository.save(p));
        }

        // ---- Carts for each user ----
        for (User u : users) {
            cartRepository.save(Cart.builder().userId(u.getId()).items(new ArrayList<>()).build());
        }

        // ---- Sample orders for first 2 users ----
        for (int i = 0; i < 2; i++) {
            User u = users.get(i);
            Order order = Order.builder()
                    .userId(u.getId())
                    .totalPrice(products.get(i).getPrice() * 2)
                    .receiverName(u.getFullName())
                    .phone(u.getPhone())
                    .address(u.getAddress())
                    .status(i == 0 ? OrderStatus.PENDING : OrderStatus.DELIVERED)
                    .build();
            OrderItem item = OrderItem.builder()
                    .productId(products.get(i).getId())
                    .quantity(2)
                    .price(products.get(i).getPrice())
                    .build();
            order.setItems(List.of(item));
            item.setOrder(order);
            orderRepository.save(order);
        }
    }
}