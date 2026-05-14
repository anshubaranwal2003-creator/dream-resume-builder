package com.resumeforge.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class SkillDto {
    private Long id;
    @NotBlank @Size(max = 100) private String name;
    private String category;
    private Integer proficiencyLevel;
}
