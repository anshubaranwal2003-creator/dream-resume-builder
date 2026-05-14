package com.resumeforge.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class JobDescriptionAnalysisRequest {
    @NotBlank private String jobDescription;
    @NotNull  private Long resumeId;
}
