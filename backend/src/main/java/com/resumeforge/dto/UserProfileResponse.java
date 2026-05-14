package com.resumeforge.dto;

import lombok.*;
import java.time.LocalDateTime;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class UserProfileResponse {
    private Long id;
    private String username;
    private String email;
    private String firstName;
    private String lastName;
    private String profilePictureUrl;
    private String githubUrl;
    private String linkedinUrl;
    private String role;
    private String plan;
    private Boolean emailVerified;
    private LocalDateTime createdAt;
    private int resumeCount;
}
