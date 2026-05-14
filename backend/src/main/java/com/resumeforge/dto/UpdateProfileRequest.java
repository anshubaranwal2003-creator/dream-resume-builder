package com.resumeforge.dto;

import jakarta.validation.constraints.Size;
import lombok.*;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class UpdateProfileRequest {
    @Size(max = 50) private String firstName;
    @Size(max = 50) private String lastName;
    private String githubUrl;
    private String linkedinUrl;
}
