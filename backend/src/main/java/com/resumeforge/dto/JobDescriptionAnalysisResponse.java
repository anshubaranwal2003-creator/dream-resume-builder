package com.resumeforge.dto;

import lombok.*;
import java.util.List;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class JobDescriptionAnalysisResponse {
    private Integer matchScore;
    private List<String> matchedKeywords;
    private List<String> missingKeywords;
    private List<String> recommendations;
    private String optimizedSummary;
}
