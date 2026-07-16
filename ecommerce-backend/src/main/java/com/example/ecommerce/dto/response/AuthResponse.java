package com.example.ecommerce.dto.response;

import lombok.*;

/**
 * Response payload after successful authentication.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuthResponse {
    private String token;
    private String tokenType; // "Bearer"
    private Long id;
    private String username;
    private String email;
    private String fullName;
    private String role;
}