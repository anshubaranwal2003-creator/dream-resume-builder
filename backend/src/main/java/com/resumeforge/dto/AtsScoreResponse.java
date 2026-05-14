package com.resumeforge.dto;

import lombok.*;
import java.util.List;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class AtsScoreResponse {
    private Integer overallScore;
    private String grade;
    private Integer keywordScore;
    private Integer formatScore;
    private Integer contentScore;
    private Integer lengthScore;
    private List<String> foundKeywords;
    private List<String> missingKeywords;
    private List<String> strengths;
    private List<String> improvements;
    private List<String> suggestions;
}
