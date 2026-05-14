package com.resumeforge.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class AiSuggestionsRequest {
    @NotNull  private Long resumeId;
    @NotBlank private String targetRole;
}
