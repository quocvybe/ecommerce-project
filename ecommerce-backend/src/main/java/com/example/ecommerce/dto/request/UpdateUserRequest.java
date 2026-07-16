package com.example.ecommerce.dto.request;

import com.example.ecommerce.entity.Role;
import lombok.*;

/**
 * Request payload for admin to update a user's role/lock status.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateUserRequest {
    private Role role;
    private Boolean enabled;
}