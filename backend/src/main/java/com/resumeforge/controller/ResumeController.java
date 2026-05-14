package com.resumeforge.controller;

import com.resumeforge.dto.*;
import com.resumeforge.entity.User;
import com.resumeforge.exception.ResourceNotFoundException;
import com.resumeforge.repository.UserRepository;
import com.resumeforge.service.ResumeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/resumes")
@RequiredArgsConstructor
@Slf4j
public class ResumeController {

    private final ResumeService resumeService;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<ApiResponse<List<ResumeListResponse>>> getAllResumes(
            @AuthenticationPrincipal UserDetails userDetails) {
        Long userId = resolveUserId(userDetails);
        return ResponseEntity.ok(ApiResponse.success(resumeService.getAllResumes(userId)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ResumeDetailResponse>> getResume(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {
        Long userId = resolveUserId(userDetails);
        return ResponseEntity.ok(ApiResponse.success(resumeService.getResumeById(id, userId)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ResumeDetailResponse>> createResume(
            @Valid @RequestBody CreateResumeRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        Long userId = resolveUserId(userDetails);
        ResumeDetailResponse resume = resumeService.createResume(request, userId);
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(ApiResponse.success("Resume created", resume));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ResumeDetailResponse>> updateResume(
            @PathVariable Long id,
            @Valid @RequestBody UpdateResumeRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        Long userId = resolveUserId(userDetails);
        return ResponseEntity.ok(ApiResponse.success(
            "Resume updated", resumeService.updateResume(id, request, userId)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteResume(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {
        Long userId = resolveUserId(userDetails);
        resumeService.deleteResume(id, userId);
        return ResponseEntity.ok(ApiResponse.success("Resume deleted", null));
    }

    @PostMapping("/{id}/duplicate")
    public ResponseEntity<ApiResponse<ResumeDetailResponse>> duplicateResume(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {
        Long userId = resolveUserId(userDetails);
        return ResponseEntity.ok(ApiResponse.success(
            "Resume duplicated", resumeService.duplicateResume(id, userId)));
    }

    @PatchMapping("/{id}/set-default")
    public ResponseEntity<ApiResponse<Void>> setDefault(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {
        Long userId = resolveUserId(userDetails);
        resumeService.setDefaultResume(id, userId);
        return ResponseEntity.ok(ApiResponse.success("Default resume updated", null));
    }

    @PostMapping("/{id}/share")
    public ResponseEntity<ApiResponse<ShareResumeResponse>> shareResume(
            @PathVariable Long id,
            @Valid @RequestBody ShareResumeRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        Long userId = resolveUserId(userDetails);
        return ResponseEntity.ok(ApiResponse.success(
            resumeService.shareResume(id, userId, request)));
    }

    @GetMapping("/shared/{shareToken}")
    public ResponseEntity<ApiResponse<ResumeDetailResponse>> getShared(
            @PathVariable String shareToken,
            @RequestParam(required = false) String password) {
        return ResponseEntity.ok(ApiResponse.success(
            resumeService.getSharedResume(shareToken, password)));
    }

    private Long resolveUserId(UserDetails userDetails) {
        return userRepository.findByEmail(userDetails.getUsername())
            .map(User::getId)
            .orElseThrow(() -> new ResourceNotFoundException("User", "email",
                userDetails.getUsername()));
    }
}
