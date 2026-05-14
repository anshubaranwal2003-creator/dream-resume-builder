package com.resumeforge.service;

import com.resumeforge.dto.*;
import com.resumeforge.entity.*;
import com.resumeforge.exception.*;
import com.resumeforge.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class ResumeService {

    private final ResumeRepository resumeRepository;
    private final UserRepository userRepository;
    private final AtsService atsService;

    // ── CRUD ──────────────────────────────────────────────────

    @Transactional(readOnly = true)
    public List<ResumeListResponse> getAllResumes(Long userId) {
        return resumeRepository.findByUserIdOrderByUpdatedAtDesc(userId)
            .stream().map(this::toListResponse).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public ResumeDetailResponse getResumeById(Long resumeId, Long userId) {
        Resume resume = findResumeForUser(resumeId, userId);
        return toDetailResponse(resume);
    }

    public ResumeDetailResponse createResume(CreateResumeRequest request, Long userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        // Free plan limit: 3 resumes
        if (user.getPlan() == User.Plan.FREE &&
            resumeRepository.countByUserId(userId) >= 3) {
            throw new BadRequestException(
                "Free plan allows max 3 resumes. Upgrade to Pro for unlimited resumes.");
        }

        Resume resume = Resume.builder()
            .title(request.getTitle())
            .templateType(parseTemplate(request.getTemplateType()))
            .firstName(request.getFirstName())
            .lastName(request.getLastName())
            .jobTitle(request.getJobTitle())
            .email(request.getEmail() != null ? request.getEmail() : user.getEmail())
            .phone(request.getPhone())
            .location(request.getLocation())
            .summary(request.getSummary())
            .user(user)
            .build();

        resume = resumeRepository.save(resume);
        log.info("Resume created: id={} for userId={}", resume.getId(), userId);
        return toDetailResponse(resume);
    }

    public ResumeDetailResponse updateResume(Long resumeId, UpdateResumeRequest request, Long userId) {
        Resume resume = findResumeForUser(resumeId, userId);

        if (request.getTitle() != null) resume.setTitle(request.getTitle());
        if (request.getTemplateType() != null)
            resume.setTemplateType(parseTemplate(request.getTemplateType()));
        if (request.getAccentColor() != null) resume.setAccentColor(request.getAccentColor());
        if (request.getFontFamily() != null) resume.setFontFamily(request.getFontFamily());
        if (request.getFontSize() != null) resume.setFontSize(request.getFontSize());
        if (request.getLayoutType() != null)
            resume.setLayoutType(Resume.LayoutType.valueOf(request.getLayoutType()));
        if (request.getFirstName() != null) resume.setFirstName(request.getFirstName());
        if (request.getLastName() != null) resume.setLastName(request.getLastName());
        if (request.getJobTitle() != null) resume.setJobTitle(request.getJobTitle());
        if (request.getEmail() != null) resume.setEmail(request.getEmail());
        if (request.getPhone() != null) resume.setPhone(request.getPhone());
        if (request.getLocation() != null) resume.setLocation(request.getLocation());
        if (request.getLinkedinUrl() != null) resume.setLinkedinUrl(request.getLinkedinUrl());
        if (request.getGithubUrl() != null) resume.setGithubUrl(request.getGithubUrl());
        if (request.getPortfolioUrl() != null) resume.setPortfolioUrl(request.getPortfolioUrl());
        if (request.getSummary() != null) resume.setSummary(request.getSummary());
        if (request.getSectionOrder() != null) resume.setSectionOrder(request.getSectionOrder());
        if (request.getShareVisibility() != null)
            resume.setShareVisibility(Resume.ShareVisibility.valueOf(request.getShareVisibility()));

        resumeRepository.save(resume);
        return toDetailResponse(resume);
    }

    public void deleteResume(Long resumeId, Long userId) {
        if (!resumeRepository.existsByIdAndUserId(resumeId, userId)) {
            throw new ResourceNotFoundException("Resume", "id", resumeId);
        }
        resumeRepository.deleteById(resumeId);
        log.info("Resume deleted: id={} by userId={}", resumeId, userId);
    }

    public ResumeDetailResponse duplicateResume(Long resumeId, Long userId) {
        Resume original = findResumeForUser(resumeId, userId);
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Resume copy = Resume.builder()
            .title(original.getTitle() + " (Copy)")
            .templateType(original.getTemplateType())
            .accentColor(original.getAccentColor())
            .fontFamily(original.getFontFamily())
            .fontSize(original.getFontSize())
            .layoutType(original.getLayoutType())
            .firstName(original.getFirstName())
            .lastName(original.getLastName())
            .jobTitle(original.getJobTitle())
            .email(original.getEmail())
            .phone(original.getPhone())
            .location(original.getLocation())
            .linkedinUrl(original.getLinkedinUrl())
            .githubUrl(original.getGithubUrl())
            .summary(original.getSummary())
            .sectionOrder(original.getSectionOrder())
            .user(user)
            .build();

        copy = resumeRepository.save(copy);
        log.info("Resume duplicated: original={}, copy={}", resumeId, copy.getId());
        return toDetailResponse(copy);
    }

    // ── SHARING ───────────────────────────────────────────────

    public ShareResumeResponse shareResume(Long resumeId, Long userId,
                                            ShareResumeRequest request) {
        Resume resume = findResumeForUser(resumeId, userId);

        if (resume.getShareToken() == null) {
            resume.setShareToken(UUID.randomUUID().toString().replace("-", ""));
        }
        resume.setShareVisibility(
            Resume.ShareVisibility.valueOf(request.getVisibility()));

        if (request.getPassword() != null && !request.getPassword().isBlank()) {
            resume.setSharePassword(request.getPassword()); // hash in prod
        }

        resumeRepository.save(resume);
        String shareUrl = "https://resumeforge.app/r/" + resume.getShareToken();

        return ShareResumeResponse.builder()
            .shareUrl(shareUrl)
            .shareToken(resume.getShareToken())
            .visibility(request.getVisibility())
            .build();
    }

    @Transactional(readOnly = true)
    public ResumeDetailResponse getSharedResume(String shareToken, String password) {
        Resume resume = resumeRepository.findByShareToken(shareToken)
            .orElseThrow(() -> new ResourceNotFoundException("Resume", "shareToken", shareToken));

        if (resume.getShareVisibility() == Resume.ShareVisibility.PRIVATE) {
            throw new UnauthorizedException("This resume is private");
        }
        if (resume.getShareVisibility() == Resume.ShareVisibility.PASSWORD_PROTECTED) {
            if (!resume.getSharePassword().equals(password)) {
                throw new UnauthorizedException("Incorrect password");
            }
        }

        resumeRepository.incrementViewCount(resume.getId());
        return toDetailResponse(resume);
    }

    // ── DEFAULT ───────────────────────────────────────────────

    public void setDefaultResume(Long resumeId, Long userId) {
        findResumeForUser(resumeId, userId); // verify ownership
        resumeRepository.clearDefaultForUser(userId);
        resumeRepository.findById(resumeId).ifPresent(r -> {
            r.setIsDefault(true);
            resumeRepository.save(r);
        });
    }

    // ── UTILS ─────────────────────────────────────────────────

    private Resume findResumeForUser(Long resumeId, Long userId) {
        return resumeRepository.findByIdAndUserId(resumeId, userId)
            .orElseThrow(() -> new ResourceNotFoundException("Resume", "id", resumeId));
    }

    private Resume.TemplateType parseTemplate(String s) {
        if (s == null) return Resume.TemplateType.MODERN;
        try { return Resume.TemplateType.valueOf(s.toUpperCase()); }
        catch (IllegalArgumentException e) { return Resume.TemplateType.MODERN; }
    }

    // ── MAPPERS ───────────────────────────────────────────────

    private ResumeListResponse toListResponse(Resume r) {
        return ResumeListResponse.builder()
            .id(r.getId())
            .title(r.getTitle())
            .templateType(r.getTemplateType().name())
            .lastAtsScore(r.getLastAtsScore())
            .isDefault(r.getIsDefault())
            .createdAt(r.getCreatedAt())
            .updatedAt(r.getUpdatedAt())
            .viewCount(r.getViewCount())
            .downloadCount(r.getDownloadCount())
            .build();
    }

    private ResumeDetailResponse toDetailResponse(Resume r) {
        return ResumeDetailResponse.builder()
            .id(r.getId())
            .title(r.getTitle())
            .templateType(r.getTemplateType().name())
            .accentColor(r.getAccentColor())
            .fontFamily(r.getFontFamily())
            .fontSize(r.getFontSize())
            .layoutType(r.getLayoutType().name())
            .firstName(r.getFirstName())
            .lastName(r.getLastName())
            .jobTitle(r.getJobTitle())
            .email(r.getEmail())
            .phone(r.getPhone())
            .location(r.getLocation())
            .linkedinUrl(r.getLinkedinUrl())
            .githubUrl(r.getGithubUrl())
            .portfolioUrl(r.getPortfolioUrl())
            .summary(r.getSummary())
            .sectionOrder(r.getSectionOrder())
            .shareToken(r.getShareToken())
            .shareVisibility(r.getShareVisibility().name())
            .lastAtsScore(r.getLastAtsScore())
            .isDefault(r.getIsDefault())
            .createdAt(r.getCreatedAt())
            .updatedAt(r.getUpdatedAt())
            .workExperiences(r.getWorkExperiences().stream().map(we ->
                WorkExperienceDto.builder()
                    .id(we.getId()).jobTitle(we.getJobTitle())
                    .company(we.getCompany()).location(we.getLocation())
                    .startDate(we.getStartDate()).endDate(we.getEndDate())
                    .isCurrent(we.getIsCurrent()).description(we.getDescription())
                    .displayOrder(we.getDisplayOrder()).build()
            ).collect(Collectors.toList()))
            .educations(r.getEducations().stream().map(e ->
                EducationDto.builder()
                    .id(e.getId()).degree(e.getDegree())
                    .institution(e.getInstitution()).fieldOfStudy(e.getFieldOfStudy())
                    .startYear(e.getStartYear()).endYear(e.getEndYear())
                    .grade(e.getGrade()).description(e.getDescription())
                    .displayOrder(e.getDisplayOrder()).build()
            ).collect(Collectors.toList()))
            .skills(r.getSkills().stream().map(s ->
                SkillDto.builder()
                    .id(s.getId()).name(s.getName())
                    .category(s.getCategory().name())
                    .proficiencyLevel(s.getProficiencyLevel()).build()
            ).collect(Collectors.toList()))
            .projects(r.getProjects().stream().map(p ->
                ProjectDto.builder()
                    .id(p.getId()).name(p.getName())
                    .description(p.getDescription()).githubUrl(p.getGithubUrl())
                    .liveUrl(p.getLiveUrl()).techStack(p.getTechStack())
                    .startDate(p.getStartDate()).endDate(p.getEndDate())
                    .displayOrder(p.getDisplayOrder()).build()
            ).collect(Collectors.toList()))
            .certifications(r.getCertifications().stream().map(c ->
                CertificationDto.builder()
                    .id(c.getId()).name(c.getName())
                    .issuingOrg(c.getIssuingOrg()).issueDate(c.getIssueDate())
                    .expiryDate(c.getExpiryDate()).credentialId(c.getCredentialId())
                    .credentialUrl(c.getCredentialUrl()).build()
            ).collect(Collectors.toList()))
            .achievements(r.getAchievements().stream().map(a ->
                AchievementDto.builder()
                    .id(a.getId()).title(a.getTitle())
                    .description(a.getDescription())
                    .achievementDate(a.getAchievementDate())
                    .issuer(a.getIssuer()).build()
            ).collect(Collectors.toList()))
            .build();
    }
}
