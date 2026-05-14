package com.resumeforge.service;

import com.resumeforge.dto.*;
import com.resumeforge.entity.Resume;
import com.resumeforge.repository.ResumeRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class AtsService {

    private final ResumeRepository resumeRepository;
    private final OpenAiService openAiService;

    // Role-specific keyword banks
    private static final Map<String, List<String>> ROLE_KEYWORDS = Map.of(
        "software engineer", List.of(
            "java", "spring boot", "microservices", "rest api", "docker",
            "kubernetes", "ci/cd", "agile", "scrum", "git", "unit testing",
            "sql", "nosql", "design patterns", "object-oriented", "tdd",
            "distributed systems", "aws", "azure", "gcp", "kafka", "redis"
        ),
        "data scientist", List.of(
            "python", "machine learning", "deep learning", "tensorflow", "pytorch",
            "pandas", "numpy", "scikit-learn", "sql", "statistics", "data analysis",
            "nlp", "computer vision", "data visualization", "a/b testing",
            "feature engineering", "model deployment", "spark", "hadoop", "r"
        ),
        "devops engineer", List.of(
            "docker", "kubernetes", "terraform", "ansible", "jenkins", "github actions",
            "aws", "azure", "gcp", "linux", "bash", "python", "monitoring",
            "prometheus", "grafana", "elk stack", "ci/cd", "helm", "nginx"
        ),
        "frontend developer", List.of(
            "react", "angular", "vue", "typescript", "javascript", "html", "css",
            "redux", "webpack", "jest", "cypress", "responsive design", "rest api",
            "graphql", "performance optimization", "accessibility", "figma"
        )
    );

    private static final List<String> POWER_ACTION_VERBS = List.of(
        "led", "architected", "designed", "built", "developed", "implemented",
        "optimized", "reduced", "increased", "improved", "delivered", "managed",
        "mentored", "collaborated", "automated", "migrated", "launched", "scaled"
    );

    private static final List<String> QUANTIFIER_PATTERNS = List.of(
        "%", "x faster", "x improvement", "million", "billion",
        "k+", "m+", "$", "₹", "€", "uptime", "latency"
    );

    @Transactional
    public AtsScoreResponse scoreResume(Long resumeId) {
        Resume resume = resumeRepository.findById(resumeId)
            .orElseThrow(() -> new RuntimeException("Resume not found: " + resumeId));

        String resumeText = extractText(resume);
        String role = resume.getJobTitle() != null ? resume.getJobTitle().toLowerCase() : "software engineer";
        List<String> targetKeywords = resolveKeywords(role);

        // Score components
        int keywordScore   = scoreKeywords(resumeText, targetKeywords);
        int formatScore    = scoreFormat(resume);
        int contentScore   = scoreContent(resumeText, resume);
        int lengthScore    = scoreLength(resumeText);

        int overall = (int) Math.round(
            keywordScore * 0.35 + formatScore * 0.25 +
            contentScore * 0.25 + lengthScore * 0.15
        );

        // Keyword breakdown
        List<String> found = targetKeywords.stream()
            .filter(k -> resumeText.toLowerCase().contains(k.toLowerCase()))
            .collect(Collectors.toList());
        List<String> missing = targetKeywords.stream()
            .filter(k -> !resumeText.toLowerCase().contains(k.toLowerCase()))
            .limit(10)
            .collect(Collectors.toList());

        List<String> strengths  = buildStrengths(resume, resumeText, keywordScore, formatScore);
        List<String> improvements = buildImprovements(resume, resumeText, missing, contentScore);

        // Persist score
        resume.setLastAtsScore(overall);
        resumeRepository.save(resume);

        return AtsScoreResponse.builder()
            .overallScore(overall)
            .grade(scoreToGrade(overall))
            .keywordScore(keywordScore)
            .formatScore(formatScore)
            .contentScore(contentScore)
            .lengthScore(lengthScore)
            .foundKeywords(found)
            .missingKeywords(missing)
            .strengths(strengths)
            .improvements(improvements)
            .suggestions(buildQuickWins(missing, resume))
            .build();
    }

    public JobDescriptionAnalysisResponse analyzeJobDescription(
            Long resumeId, String jobDescription, Long userId) {

        Resume resume = resumeRepository.findById(resumeId)
            .orElseThrow(() -> new RuntimeException("Resume not found"));

        String resumeText = extractText(resume).toLowerCase();
        List<String> jdKeywords = extractKeywordsFromJD(jobDescription);

        List<String> matched = jdKeywords.stream()
            .filter(k -> resumeText.contains(k.toLowerCase()))
            .collect(Collectors.toList());
        List<String> missing = jdKeywords.stream()
            .filter(k -> !resumeText.contains(k.toLowerCase()))
            .collect(Collectors.toList());

        int matchScore = jdKeywords.isEmpty() ? 0 :
            (int) Math.round((double) matched.size() / jdKeywords.size() * 100);

        List<String> recs = new ArrayList<>();
        if (!missing.isEmpty()) {
            recs.add("Add these missing keywords naturally in your experience: " +
                String.join(", ", missing.subList(0, Math.min(5, missing.size()))));
        }
        if (matchScore < 70) {
            recs.add("Update your professional summary to mirror language in the job description");
        }
        recs.add("Use exact phrases from the JD in your bullet points where applicable");

        // AI-enhanced recommendations
        String optimizedSummary = openAiService.generateOptimizedSummary(
            resume.getSummary(), jobDescription, resume.getJobTitle());

        return JobDescriptionAnalysisResponse.builder()
            .matchScore(matchScore)
            .matchedKeywords(matched)
            .missingKeywords(missing)
            .recommendations(recs)
            .optimizedSummary(optimizedSummary)
            .build();
    }

    // ── Private Scoring Methods ───────────────────────────────

    private int scoreKeywords(String text, List<String> keywords) {
        if (keywords.isEmpty()) return 70;
        long found = keywords.stream()
            .filter(k -> text.toLowerCase().contains(k.toLowerCase())).count();
        return Math.min(100, (int) Math.round((double) found / keywords.size() * 100));
    }

    private int scoreFormat(Resume resume) {
        int score = 40; // base
        if (resume.getEmail() != null)     score += 10;
        if (resume.getPhone() != null)     score += 10;
        if (resume.getLocation() != null)  score += 5;
        if (resume.getLinkedinUrl() != null) score += 10;
        if (resume.getGithubUrl() != null)   score += 5;
        if (!resume.getWorkExperiences().isEmpty()) score += 10;
        if (!resume.getEducations().isEmpty())      score += 5;
        if (!resume.getSkills().isEmpty())          score += 5;
        return Math.min(100, score);
    }

    private int scoreContent(String text, Resume resume) {
        int score = 50;
        String lower = text.toLowerCase();

        // Check for power verbs
        long verbCount = POWER_ACTION_VERBS.stream()
            .filter(v -> lower.contains(v)).count();
        score += Math.min(20, (int)(verbCount * 2));

        // Check for quantified achievements
        long quantCount = QUANTIFIER_PATTERNS.stream()
            .filter(p -> lower.contains(p)).count();
        score += Math.min(20, (int)(quantCount * 4));

        // Summary present
        if (resume.getSummary() != null && resume.getSummary().length() > 50) score += 5;

        // Multiple experience entries
        if (resume.getWorkExperiences().size() >= 2) score += 5;

        return Math.min(100, score);
    }

    private int scoreLength(String text) {
        int wordCount = text.split("\\s+").length;
        if (wordCount < 200) return 40;
        if (wordCount < 400) return 60;
        if (wordCount <= 800) return 95;
        if (wordCount <= 1200) return 80;
        return 60; // too long
    }

    private List<String> buildStrengths(Resume resume, String text,
                                         int keywordScore, int formatScore) {
        List<String> s = new ArrayList<>();
        if (formatScore >= 80) s.add("Complete contact information — ATS can parse easily");
        if (keywordScore >= 70) s.add("Good keyword density for target role");
        if (resume.getWorkExperiences().size() >= 2)
            s.add("Multiple experience entries show career progression");
        if (QUANTIFIER_PATTERNS.stream().anyMatch(p -> text.toLowerCase().contains(p)))
            s.add("Quantified achievements strengthen credibility");
        if (resume.getGithubUrl() != null)
            s.add("GitHub profile increases visibility for tech roles");
        if (resume.getProjects().size() >= 1)
            s.add("Projects section demonstrates hands-on experience");
        return s;
    }

    private List<String> buildImprovements(Resume resume, String text,
                                             List<String> missing, int contentScore) {
        List<String> i = new ArrayList<>();
        if (!missing.isEmpty())
            i.add("Add missing keywords: " + String.join(", ", missing.subList(0, Math.min(4, missing.size()))));
        if (resume.getSummary() == null || resume.getSummary().length() < 50)
            i.add("Write a 3-4 sentence professional summary with role keywords");
        if (resume.getLinkedinUrl() == null) i.add("Add LinkedIn URL to improve recruiter access");
        if (contentScore < 70)
            i.add("Use more action verbs (Led, Architected, Optimized) in bullet points");
        if (resume.getCertifications().isEmpty())
            i.add("Add relevant certifications (AWS, Oracle, etc.) to boost credibility");
        return i;
    }

    private List<String> buildQuickWins(List<String> missing, Resume resume) {
        List<String> tips = new ArrayList<>();
        if (!missing.isEmpty())
            tips.add("Quick win: Add '" + missing.get(0) + "' to your skills section (+5 ATS points)");
        if (resume.getLinkedinUrl() == null)
            tips.add("Quick win: Add LinkedIn URL (+8 ATS points)");
        tips.add("Tailor your summary for each job application for best results");
        return tips;
    }

    private List<String> resolveKeywords(String role) {
        return ROLE_KEYWORDS.entrySet().stream()
            .filter(e -> role.contains(e.getKey()) || e.getKey().contains(role))
            .findFirst()
            .map(Map.Entry::getValue)
            .orElse(ROLE_KEYWORDS.get("software engineer"));
    }

    private List<String> extractKeywordsFromJD(String jd) {
        String lower = jd.toLowerCase();
        List<String> allKeywords = ROLE_KEYWORDS.values().stream()
            .flatMap(List::stream).distinct().collect(Collectors.toList());
        return allKeywords.stream()
            .filter(k -> lower.contains(k.toLowerCase()))
            .collect(Collectors.toList());
    }

    private String extractText(Resume resume) {
        StringBuilder sb = new StringBuilder();
        if (resume.getSummary() != null) sb.append(resume.getSummary()).append(" ");
        if (resume.getJobTitle() != null) sb.append(resume.getJobTitle()).append(" ");
        resume.getSkills().forEach(s -> sb.append(s.getName()).append(" "));
        resume.getWorkExperiences().forEach(we -> {
            sb.append(we.getJobTitle()).append(" ").append(we.getCompany()).append(" ");
            if (we.getDescription() != null) sb.append(we.getDescription()).append(" ");
        });
        resume.getProjects().forEach(p -> {
            sb.append(p.getName()).append(" ");
            if (p.getTechStack() != null) sb.append(p.getTechStack()).append(" ");
            if (p.getDescription() != null) sb.append(p.getDescription()).append(" ");
        });
        resume.getCertifications().forEach(c ->
            sb.append(c.getName()).append(" ").append(c.getIssuingOrg()).append(" "));
        return sb.toString();
    }

    private String scoreToGrade(int score) {
        if (score >= 90) return "A+";
        if (score >= 80) return "A";
        if (score >= 70) return "B+";
        if (score >= 60) return "B";
        if (score >= 50) return "C";
        return "D";
    }
}
