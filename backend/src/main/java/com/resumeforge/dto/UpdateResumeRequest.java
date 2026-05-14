package com.resumeforge.dto;

import jakarta.validation.constraints.Size;
import lombok.*;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class UpdateResumeRequest {
    @Size(max = 100) private String title;
    private String templateType;
    private String accentColor;
    private String fontFamily;
    private Integer fontSize;
    private String layoutType;
    private String firstName;
    private String lastName;
    private String jobTitle;
    private String email;
    private String phone;
    private String location;
    private String linkedinUrl;
    private String githubUrl;
    private String portfolioUrl;
    private String summary;
    private String sectionOrder;
    private String shareVisibility;
}
