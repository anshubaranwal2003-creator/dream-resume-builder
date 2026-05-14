package com.resumeforge.controller;

import com.resumeforge.entity.User;
import com.resumeforge.exception.ResourceNotFoundException;
import com.resumeforge.repository.UserRepository;
import com.resumeforge.service.PdfExportService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/export")
@RequiredArgsConstructor
@Slf4j
public class ExportController {

    private final PdfExportService pdfExportService;
    private final UserRepository userRepository;

    @GetMapping("/pdf/{resumeId}")
    public ResponseEntity<byte[]> exportPdf(
            @PathVariable Long resumeId,
            @AuthenticationPrincipal UserDetails userDetails) {

        Long userId = resolveUserId(userDetails);
        byte[] pdfBytes = pdfExportService.exportResumeToPdf(resumeId, userId);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_PDF);
        headers.setContentDispositionFormData("attachment",
            "resume_" + resumeId + ".pdf");
        headers.setContentLength(pdfBytes.length);

        return ResponseEntity.ok().headers(headers).body(pdfBytes);
    }

    private Long resolveUserId(UserDetails userDetails) {
        return userRepository.findByEmail(userDetails.getUsername())
            .map(User::getId)
            .orElseThrow(() -> new ResourceNotFoundException("User", "email",
                userDetails.getUsername()));
    }
}
