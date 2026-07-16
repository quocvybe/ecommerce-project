package com.example.ecommerce.dto.response;

import com.example.ecommerce.entity.Role;
import lombok.*;

import java.time.LocalDateTime;

/**
 * User data returned to clients (no password).
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserResponse {
    private Long id;
    private String fullName;
    private String email;
    private String username;
    private String phone;
    private String address;
    private Role role;
    private Boolean enabled;
    private LocalDateTime createdAt;
}