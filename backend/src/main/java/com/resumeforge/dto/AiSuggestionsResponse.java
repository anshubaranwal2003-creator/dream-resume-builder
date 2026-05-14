package com.resumeforge.dto;

import lombok.*;
import java.util.List;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class AiSuggestionsResponse {
    private List<String> suggestedSkills;
    private List<String> suggestedKeywords;
    private List<String> bulletPointSuggestions;
    private String improvedSummary;
    private String recommendedTemplate;
    private List<String> generalTips;
}
