package com.example.ecommerce.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

/**
 * Request payload for login (email or username + password).
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LoginRequest {
    @NotBlank(message = "Tên đăng nhập/email không được để trống")
    private String usernameOrEmail;

    @NotBlank(message = "Mật khẩu không được để trống")
    private String password;
}