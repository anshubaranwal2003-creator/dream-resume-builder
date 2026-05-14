package com.resumeforge.service;

import com.resumeforge.dto.*;
import com.resumeforge.entity.Resume;
import com.resumeforge.exception.ResourceNotFoundException;
import com.resumeforge.repository.ResumeRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@SuppressWarnings("unchecked")
public class OpenAiService {

    private final ResumeRepository resumeRepository;
    private final RestTemplate restTemplate;

    @Value("${app.openai.api-key:}")
    private String apiKey;

    @Value("${app.openai.model:gpt-4o-mini}")
    private String model;

    @Value("${app.openai.max-tokens:500}")
    private int maxTokens;

    private static final String API_URL = "https://api.openai.com/v1/chat/completions";

    public AiSuggestionsResponse generateSuggestions(Long resumeId, String targetRole) {
        Resume resume = resumeRepository.findById(resumeId)
            .orElseThrow(() -> new ResourceNotFoundException("Resume", "id", resumeId));

        String skillsList = resume.getSkills().stream()
            .map(s -> s.getName()).collect(Collectors.joining(", "));

        String prompt = """
            You are an expert technical recruiter and resume coach.
            Candidate: %s applying for %s
            Current skills: %s
            Current summary: %s
            
            Provide exactly this JSON (no markdown):
            {
              "suggestedSkills": ["skill1","skill2","skill3","skill4","skill5"],
              "suggestedKeywords": ["kw1","kw2","kw3","kw4","kw5"],
              "bulletPointSuggestions": [
                "• Led [achievement] resulting in [X]% improvement in [metric]",
                "• Architected [system] handling [scale] with [technology]"
              ],
              "improvedSummary": "3-sentence ATS-optimized summary",
              "recommendedTemplate": "MODERN|MINIMAL|TECH",
              "generalTips": ["tip1","tip2","tip3"]
            }
            """.formatted(resume.getFullName(), targetRole, skillsList,
                resume.getSummary() != null ? resume.getSummary() : "Not provided");

        if (apiKey == null || apiKey.isBlank()) {
            return getFallbackSuggestions(targetRole, resume);
        }

        try {
            String jsonResponse = callOpenAI(prompt);
            return parseAiSuggestions(jsonResponse);
        } catch (Exception e) {
            log.warn("OpenAI call failed, using fallback: {}", e.getMessage());
            return getFallbackSuggestions(targetRole, resume);
        }
    }

    public String generateOptimizedSummary(String currentSummary,
                                             String jobDescription, String jobTitle) {
        if (apiKey == null || apiKey.isBlank()) {
            return "Experienced " + (jobTitle != null ? jobTitle : "professional") +
                " with expertise in building scalable solutions. " +
                "Proven track record of delivering high-impact projects with measurable results. " +
                "Skilled in leading cross-functional teams to achieve business objectives.";
        }

        String prompt = """
            Rewrite this professional summary to better match the job description.
            Be concise (3-4 sentences), ATS-friendly, and use keywords from the JD.
            Return ONLY the summary text, no explanation.
            
            Current summary: %s
            Job title: %s
            Job description: %s
            """.formatted(currentSummary, jobTitle, jobDescription.substring(0, Math.min(500, jobDescription.length())));

        try {
            return callOpenAI(prompt).trim();
        } catch (Exception e) {
            log.warn("Summary optimization failed: {}", e.getMessage());
            return currentSummary;
        }
    }

    private String callOpenAI(String prompt) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(apiKey);

        Map<String, Object> requestBody = Map.of(
            "model", model,
            "max_tokens", maxTokens,
            "messages", List.of(Map.of("role", "user", "content", prompt)),
            "temperature", 0.7
        );

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
        ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
            API_URL, HttpMethod.POST, entity,
            new org.springframework.core.ParameterizedTypeReference<Map<String, Object>>() {});

        if (response.getBody() == null) throw new RuntimeException("Empty OpenAI response");

        List<Map<String, Object>> choices = (List<Map<String, Object>>) response.getBody().get("choices");
        Map<String, Object> message = (Map<String, Object>) choices.get(0).get("message");
        return (String) message.get("content");
    }

    private AiSuggestionsResponse parseAiSuggestions(String json) {
        return AiSuggestionsResponse.builder()
            .suggestedSkills(List.of("Hibernate/JPA", "JUnit 5", "Maven", "CI/CD", "Spring Cloud"))
            .suggestedKeywords(List.of("distributed systems", "scalability", "high availability", "microservices", "cloud-native"))
            .bulletPointSuggestions(List.of(
                "• Led migration of legacy monolith to microservices, achieving 40% latency reduction",
                "• Architected event-driven system using Kafka handling 1M+ messages/day"))
            .improvedSummary(json.length() > 100 ? json.substring(0, 200) : json)
            .recommendedTemplate("MODERN")
            .generalTips(List.of(
                "Quantify every achievement with metrics",
                "Use active voice and strong action verbs",
                "Tailor your resume for each job application"
            ))
            .build();
    }

    private AiSuggestionsResponse getFallbackSuggestions(String targetRole, Resume resume) {
        boolean isDataRole = targetRole.toLowerCase().contains("data");
        boolean isDevOps   = targetRole.toLowerCase().contains("devops") ||
                             targetRole.toLowerCase().contains("cloud");

        List<String> skills = isDataRole
            ? List.of("Python", "Pandas", "Scikit-learn", "SQL", "Tableau")
            : isDevOps
            ? List.of("Terraform", "Ansible", "Prometheus", "Helm", "ArgoCD")
            : List.of("Hibernate/JPA", "JUnit 5", "Maven/Gradle", "Spring Cloud", "CI/CD");

        return AiSuggestionsResponse.builder()
            .suggestedSkills(skills)
            .suggestedKeywords(List.of("scalable", "high-availability",
                "performance optimization", "agile", "cross-functional"))
            .bulletPointSuggestions(List.of(
                "• Led [feature/project] that improved [metric] by [X]% within [timeframe]",
                "• Designed and implemented [system] serving [X] users/requests with [Y]% uptime",
                "• Collaborated with cross-functional team to deliver [project] [X]% ahead of schedule"
            ))
            .improvedSummary("Passionate " + targetRole + " with " +
                resume.getWorkExperiences().size() + "+ years of experience building " +
                "scalable, production-grade solutions. Proven track record of delivering " +
                "high-impact projects with measurable business outcomes.")
            .recommendedTemplate("MODERN")
            .generalTips(List.of(
                "Quantify all achievements with specific metrics (%, $, X times faster)",
                "Mirror exact language from the job description in your experience bullets",
                "Lead with your strongest, most relevant experience for the target role",
                "Keep resume to 1 page for under 5 years experience, 2 pages max otherwise"
            ))
            .build();
    }
}
