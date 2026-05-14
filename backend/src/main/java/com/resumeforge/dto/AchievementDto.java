package com.resumeforge.dto;

import lombok.*;
import java.time.LocalDate;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class AchievementDto {
    private Long id;
    private String title;
    private String description;
    private LocalDate achievementDate;
    private String issuer;
}
