package com.resumeforge.dto;

import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class ResumeDetailResponse {
    private Long id;
    private String title;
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
    private List<WorkExperienceDto> workExperiences;
    private List<EducationDto> educations;
    private List<SkillDto> skills;
    private List<ProjectDto> projects;
    private List<CertificationDto> certifications;
    private List<AchievementDto> achievements;
    private String shareToken;
    private String shareVisibility;
    private Integer lastAtsScore;
    private Boolean isDefault;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
