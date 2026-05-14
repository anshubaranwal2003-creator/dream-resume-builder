package com.resumeforge.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class EducationDto {
    private Long id;
    @NotBlank private String degree;
    @NotBlank private String institution;
    private String fieldOfStudy;
    private Integer startYear;
    private Integer endYear;
    private String grade;
    private String description;
    private Integer displayOrder;
}
