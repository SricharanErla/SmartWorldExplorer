package com.travelapp.dto;

import lombok.*;

/** Standard auth response containing JWT */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuthResponse {

    private String token;
    private String tokenType;
    private Long userId;
    private String username;
    private String role;
}
