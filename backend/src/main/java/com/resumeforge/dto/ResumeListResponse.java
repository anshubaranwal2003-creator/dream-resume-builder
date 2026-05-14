package com.resumeforge.dto;

import lombok.*;
import java.time.LocalDateTime;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class ResumeListResponse {
    private Long id;
    private String title;
    private String templateType;
    private Integer lastAtsScore;
    private Boolean isDefault;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private int viewCount;
    private int downloadCount;
}
