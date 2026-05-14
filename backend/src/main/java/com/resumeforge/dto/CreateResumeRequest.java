package com.resumeforge.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class CreateResumeRequest {
    @NotBlank @Size(max = 100)
    private String title;
    private String templateType;
    private String firstName;
    private String lastName;
    private String jobTitle;
    private String email;
    private String phone;
    private String location;
    private String summary;
}
