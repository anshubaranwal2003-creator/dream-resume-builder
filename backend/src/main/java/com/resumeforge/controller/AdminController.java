package com.resumeforge.controller;

import com.resumeforge.dto.ApiResponse;
import com.resumeforge.entity.User;
import com.resumeforge.repository.ResumeRepository;
import com.resumeforge.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@Slf4j
public class AdminController {

    private final UserRepository userRepository;
    private final ResumeRepository resumeRepository;

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<?>> getStats() {
        var stats = Map.of(
            "totalUsers",   userRepository.count(),
            "totalResumes", resumeRepository.count(),
            "freeUsers",    userRepository.countByPlan(User.Plan.FREE),
            "proUsers",     userRepository.countByPlan(User.Plan.PRO)
        );
        return ResponseEntity.ok(ApiResponse.success(stats));
    }

    @GetMapping("/users")
    public ResponseEntity<ApiResponse<?>> listUsers(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        var pageable = PageRequest.of(page, size);
        var users = userRepository.findAllActive(pageable);
        return ResponseEntity.ok(ApiResponse.success(users.getContent()));
    }

    @PatchMapping("/users/{id}/toggle-active")
    public ResponseEntity<ApiResponse<Void>> toggleActive(@PathVariable Long id) {
        userRepository.findById(id).ifPresent(u -> {
            u.setIsActive(!u.getIsActive());
            userRepository.save(u);
        });
        return ResponseEntity.ok(ApiResponse.success("User status toggled", null));
    }
}
