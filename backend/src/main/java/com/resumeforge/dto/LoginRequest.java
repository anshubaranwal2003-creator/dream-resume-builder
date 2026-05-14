package com.resumeforge.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class LoginRequest {
    @NotBlank private String usernameOrEmail;
    @NotBlank private String password;
}
