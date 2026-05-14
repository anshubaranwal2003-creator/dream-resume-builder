package com.resumeforge.service;

import com.itextpdf.html2pdf.ConverterProperties;
import com.itextpdf.html2pdf.HtmlConverter;
import com.itextpdf.kernel.pdf.*;
import com.resumeforge.entity.Resume;
import com.resumeforge.exception.ResourceNotFoundException;
import com.resumeforge.repository.ResumeRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;

@Service
@RequiredArgsConstructor
@Slf4j
public class PdfExportService {

    private final ResumeRepository resumeRepository;

    private static final DateTimeFormatter DATE_FMT =
        DateTimeFormatter.ofPattern("MMM yyyy");

    @Transactional
    public byte[] exportResumeToPdf(Long resumeId, Long userId) {
        Resume resume = resumeRepository.findByIdAndUserId(resumeId, userId)
            .orElseThrow(() -> new ResourceNotFoundException("Resume", "id", resumeId));

        String html = buildHtml(resume);
        byte[] pdf = convertHtmlToPdf(html);

        resumeRepository.incrementDownloadCount(resumeId);
        log.info("PDF exported for resumeId={}", resumeId);
        return pdf;
    }

    private byte[] convertHtmlToPdf(String html) {
        try (ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            WriterProperties writerProps = new WriterProperties();
            PdfWriter writer = new PdfWriter(out, writerProps);
            PdfDocument pdfDoc = new PdfDocument(writer);

            ConverterProperties props = new ConverterProperties();
            HtmlConverter.convertToPdf(html, pdfDoc, props);

            return out.toByteArray();
        } catch (Exception e) {
            log.error("PDF generation failed: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to generate PDF: " + e.getMessage(), e);
        }
    }

    private String buildHtml(Resume resume) {
        String accentColor = resume.getAccentColor() != null ? resume.getAccentColor() : "#312e81";
        String fontFamily  = resume.getFontFamily()  != null ? resume.getFontFamily()  : "Arial";

        StringBuilder html = new StringBuilder();
        html.append("""
            <!DOCTYPE html>
            <html>
            <head>
            <meta charset="UTF-8">
            <style>
              * { margin: 0; padding: 0; box-sizing: border-box; }
              body { font-family: '%s', Arial, sans-serif; font-size: 10pt; color: #1a1a1a; }
              .header { background: %s; color: white; padding: 24px 28px; }
              .name { font-size: 22pt; font-weight: 700; letter-spacing: -0.5px; }
              .title { font-size: 10pt; opacity: 0.8; margin-top: 4px; letter-spacing: 1px; }
              .contact { display: flex; gap: 16px; margin-top: 10px; font-size: 9pt; opacity: 0.85; }
              .body { display: flex; min-height: 700px; }
              .main { flex: 2; padding: 20px 24px; border-right: 1px solid #f0f0f0; }
              .aside { flex: 1; padding: 16px; background: #fafafa; }
              .section-title { font-size: 8pt; font-weight: 700; letter-spacing: 2px;
                text-transform: uppercase; color: %s;
                border-bottom: 2px solid %s; padding-bottom: 4px;
                margin: 16px 0 10px; }
              .entry { margin-bottom: 12px; }
              .entry-role { font-size: 11pt; font-weight: 600; }
              .entry-meta { font-size: 9pt; color: #666; display: flex; justify-content: space-between; margin-top: 2px; }
              .entry-desc { font-size: 9.5pt; color: #444; margin-top: 6px; line-height: 1.55; }
              .skill-tag { display: inline-block; background: #ede9fe; color: #4c1d95;
                font-size: 8.5pt; padding: 2px 8px; border-radius: 10px;
                margin: 2px; font-weight: 500; }
              .aside-label { font-size: 8.5pt; font-weight: 700; color: %s;
                text-transform: uppercase; letter-spacing: 0.5px;
                margin: 12px 0 4px; }
              .aside-val { font-size: 9pt; color: #444; line-height: 1.6; }
              a { color: %s; text-decoration: none; }
            </style>
            </head>
            <body>
            """.formatted(fontFamily, accentColor, accentColor, accentColor,
                          accentColor, accentColor, accentColor));

        // Header
        html.append("<div class='header'>");
        html.append("<div class='name'>").append(safe(resume.getFullName())).append("</div>");
        if (resume.getJobTitle() != null)
            html.append("<div class='title'>").append(safe(resume.getJobTitle())).append("</div>");
        html.append("<div class='contact'>");
        if (resume.getEmail() != null)    html.append("<span>").append(resume.getEmail()).append("</span>");
        if (resume.getPhone() != null)    html.append("<span>").append(resume.getPhone()).append("</span>");
        if (resume.getLocation() != null) html.append("<span>").append(resume.getLocation()).append("</span>");
        if (resume.getLinkedinUrl() != null) html.append("<span>").append(resume.getLinkedinUrl()).append("</span>");
        if (resume.getGithubUrl() != null)   html.append("<span>").append(resume.getGithubUrl()).append("</span>");
        html.append("</div></div>"); // end header

        html.append("<div class='body'><div class='main'>");

        // Summary
        if (resume.getSummary() != null && !resume.getSummary().isBlank()) {
            html.append("<div class='section-title'>Professional Summary</div>");
            html.append("<p style='font-size:9.5pt;color:#444;line-height:1.6'>")
                .append(safe(resume.getSummary())).append("</p>");
        }

        // Work Experience
        if (!resume.getWorkExperiences().isEmpty()) {
            html.append("<div class='section-title'>Work Experience</div>");
            resume.getWorkExperiences().forEach(we -> {
                html.append("<div class='entry'>");
                html.append("<div class='entry-role'>").append(safe(we.getJobTitle())).append("</div>");
                html.append("<div class='entry-meta'><span>")
                    .append(safe(we.getCompany())).append(we.getLocation() != null ?
                        " · " + we.getLocation() : "").append("</span><span>");
                if (we.getStartDate() != null) html.append(we.getStartDate().format(DATE_FMT));
                html.append(" – ");
                html.append(Boolean.TRUE.equals(we.getIsCurrent()) ? "Present" :
                    (we.getEndDate() != null ? we.getEndDate().format(DATE_FMT) : ""));
                html.append("</span></div>");
                if (we.getDescription() != null)
                    html.append("<div class='entry-desc'>")
                        .append(we.getDescription().replace("\n", "<br>")).append("</div>");
                html.append("</div>");
            });
        }

        // Projects
        if (!resume.getProjects().isEmpty()) {
            html.append("<div class='section-title'>Projects</div>");
            resume.getProjects().forEach(p -> {
                html.append("<div class='entry'>");
                html.append("<div class='entry-role'>").append(safe(p.getName())).append("</div>");
                html.append("<div class='entry-meta'><span style='color:#6c63ff'>");
                if (p.getGithubUrl() != null) html.append(p.getGithubUrl());
                html.append("</span><span>").append(p.getTechStack() != null ? p.getTechStack() : "")
                    .append("</span></div>");
                if (p.getDescription() != null)
                    html.append("<div class='entry-desc'>").append(safe(p.getDescription())).append("</div>");
                html.append("</div>");
            });
        }

        html.append("</div>"); // end main

        // Aside
        html.append("<div class='aside'>");

        // Education
        if (!resume.getEducations().isEmpty()) {
            html.append("<div class='aside-label'>Education</div>");
            resume.getEducations().forEach(e -> {
                html.append("<div class='aside-val'><strong>").append(safe(e.getDegree()))
                    .append("</strong><br>").append(safe(e.getInstitution()));
                if (e.getStartYear() != null)
                    html.append("<br>").append(e.getStartYear()).append(" – ")
                        .append(e.getEndYear() != null ? e.getEndYear() : "Present");
                if (e.getGrade() != null) html.append("<br>").append(e.getGrade());
                html.append("</div>");
            });
        }

        // Skills
        if (!resume.getSkills().isEmpty()) {
            html.append("<div class='aside-label'>Technical Skills</div><div>");
            resume.getSkills().forEach(s ->
                html.append("<span class='skill-tag'>").append(safe(s.getName())).append("</span>"));
            html.append("</div>");
        }

        // Certifications
        if (!resume.getCertifications().isEmpty()) {
            html.append("<div class='aside-label'>Certifications</div>");
            resume.getCertifications().forEach(c -> {
                html.append("<div class='aside-val'><strong>").append(safe(c.getName()))
                    .append("</strong><br>").append(safe(c.getIssuingOrg()));
                if (c.getIssueDate() != null)
                    html.append(" · ").append(c.getIssueDate().getYear());
                html.append("</div>");
            });
        }

        html.append("</div></div></body></html>"); // end aside, body, html
        return html.toString();
    }

    private String safe(String s) {
        if (s == null) return "";
        return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;");
    }
}
