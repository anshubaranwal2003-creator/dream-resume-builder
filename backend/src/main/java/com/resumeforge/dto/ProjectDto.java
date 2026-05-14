package com.resumeforge.dto;

import lombok.*;
import java.time.LocalDate;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class ProjectDto {
    private Long id;
    private String name;
    private String description;
    private String githubUrl;
    private String liveUrl;
    private String techStack;
    private LocalDate startDate;
    private LocalDate endDate;
    private Integer displayOrder;
}
