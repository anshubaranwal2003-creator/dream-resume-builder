package com.resumeforge.controller;

import com.resumeforge.dto.*;
import com.resumeforge.entity.User;
import com.resumeforge.exception.ResourceNotFoundException;
import com.resumeforge.repository.UserRepository;
import com.resumeforge.service.AtsService;
import com.resumeforge.service.OpenAiService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ats")
@RequiredArgsConstructor
@Slf4j
public class AtsController {

    private final AtsService atsService;
    private final OpenAiService openAiService;
    private final UserRepository userRepository;

    @GetMapping("/score/{resumeId}")
    public ResponseEntity<ApiResponse<AtsScoreResponse>> getScore(
            @PathVariable Long resumeId,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(ApiResponse.success(atsService.scoreResume(resumeId)));
    }

    @PostMapping("/analyze-jd")
    public ResponseEntity<ApiResponse<JobDescriptionAnalysisResponse>> analyzeJD(
            @Valid @RequestBody JobDescriptionAnalysisRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        Long userId = resolveUserId(userDetails);
        return ResponseEntity.ok(ApiResponse.success(
            atsService.analyzeJobDescription(request.getResumeId(),
                request.getJobDescription(), userId)));
    }

    @PostMapping("/suggestions")
    public ResponseEntity<ApiResponse<AiSuggestionsResponse>> getSuggestions(
            @Valid @RequestBody AiSuggestionsRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(ApiResponse.success(
            openAiService.generateSuggestions(request.getResumeId(),
                request.getTargetRole())));
    }

    private Long resolveUserId(UserDetails userDetails) {
        return userRepository.findByEmail(userDetails.getUsername())
            .map(User::getId)
            .orElseThrow(() -> new ResourceNotFoundException("User", "email",
                userDetails.getUsername()));
    }
}
