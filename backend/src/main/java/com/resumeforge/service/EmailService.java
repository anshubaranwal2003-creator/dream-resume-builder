package com.resumeforge.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import jakarta.mail.internet.MimeMessage;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:noreply@resumeforge.app}")
    private String fromEmail;

    @Async
    public void sendVerificationEmail(String to, String firstName, String token) {
        String link = "https://resumeforge.app/verify-email?token=" + token;
        String html = """
            <div style="font-family:Arial,sans-serif;max-width:500px;margin:0 auto">
              <h2 style="color:#312e81">Welcome to ResumeForge, %s!</h2>
              <p>Please verify your email to get started building ATS-optimized resumes.</p>
              <a href="%s"
                 style="display:inline-block;background:#6c63ff;color:white;
                        padding:12px 24px;border-radius:8px;text-decoration:none;
                        margin:16px 0;font-weight:600">
                Verify Email
              </a>
              <p style="color:#666;font-size:12px">
                This link expires in 24 hours. If you didn't register, ignore this email.
              </p>
            </div>
            """.formatted(firstName, link);
        sendHtmlEmail(to, "Verify your ResumeForge email", html);
    }

    @Async
    public void sendPasswordResetEmail(String to, String firstName, String token) {
        String link = "https://resumeforge.app/reset-password?token=" + token;
        String html = """
            <div style="font-family:Arial,sans-serif;max-width:500px;margin:0 auto">
              <h2 style="color:#312e81">Password Reset Request</h2>
              <p>Hi %s, we received a request to reset your password.</p>
              <a href="%s"
                 style="display:inline-block;background:#6c63ff;color:white;
                        padding:12px 24px;border-radius:8px;text-decoration:none;
                        margin:16px 0;font-weight:600">
                Reset Password
              </a>
              <p style="color:#666;font-size:12px">
                This link expires in 2 hours. If you didn't request this, ignore this email.
              </p>
            </div>
            """.formatted(firstName, link);
        sendHtmlEmail(to, "Reset your ResumeForge password", html);
    }

    private void sendHtmlEmail(String to, String subject, String htmlBody) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            helper.setFrom(fromEmail);
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(htmlBody, true);
            mailSender.send(message);
            log.info("Email sent to {} — {}", to, subject);
        } catch (Exception e) {
            log.error("Failed to send email to {}: {}", to, e.getMessage());
        }
    }
}
