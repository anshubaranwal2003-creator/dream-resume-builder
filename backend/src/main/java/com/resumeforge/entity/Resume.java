package com.resumeforge.entity;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "resumes", indexes = {
    @Index(name = "idx_resume_user", columnList = "user_id"),
    @Index(name = "idx_resume_share_token", columnList = "share_token")
})
@EntityListeners(AuditingEntityListener.class)
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
public class Resume {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @EqualsAndHashCode.Include
    private Long id;

    @Column(nullable = false, length = 100)
    private String title;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private TemplateType templateType = TemplateType.MODERN;

    // ── Customization ──────────────────────────────────────
    @Column(name = "accent_color", length = 20)
    @Builder.Default
    private String accentColor = "#312e81";

    @Column(name = "font_family", length = 50)
    @Builder.Default
    private String fontFamily = "DM Sans";

    @Column(name = "font_size")
    @Builder.Default
    private Integer fontSize = 10;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private LayoutType layoutType = LayoutType.TWO_COLUMN;

    // ── Personal Info ──────────────────────────────────────
    @Column(name = "first_name")
    private String firstName;

    @Column(name = "last_name")
    private String lastName;

    @Column(name = "job_title")
    private String jobTitle;

    private String email;
    private String phone;
    private String location;

    @Column(name = "linkedin_url")
    private String linkedinUrl;

    @Column(name = "github_url")
    private String githubUrl;

    @Column(name = "portfolio_url")
    private String portfolioUrl;

    @Column(columnDefinition = "TEXT")
    private String summary;

    // ── Section Ordering (JSON array of section names) ────
    @Column(name = "section_order", columnDefinition = "TEXT")
    @Builder.Default
    private String sectionOrder = "[\"summary\",\"experience\",\"education\",\"skills\",\"projects\",\"certifications\",\"achievements\"]";

    // ── Sharing ───────────────────────────────────────────
    @Column(name = "share_token", unique = true)
    private String shareToken;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private ShareVisibility shareVisibility = ShareVisibility.PRIVATE;

    @Column(name = "share_password")
    private String sharePassword;

    // ── Analytics ─────────────────────────────────────────
    @Column(name = "view_count")
    @Builder.Default
    private Integer viewCount = 0;

    @Column(name = "download_count")
    @Builder.Default
    private Integer downloadCount = 0;

    @Column(name = "last_ats_score")
    private Integer lastAtsScore;

    // ── Status ────────────────────────────────────────────
    @Column(name = "is_default")
    @Builder.Default
    private Boolean isDefault = false;

    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // ── Relationships ─────────────────────────────────────
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @ToString.Exclude
    private User user;

    @OneToMany(mappedBy = "resume", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("displayOrder ASC")
    @Builder.Default
    @ToString.Exclude
    private List<WorkExperience> workExperiences = new ArrayList<>();

    @OneToMany(mappedBy = "resume", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("displayOrder ASC")
    @Builder.Default
    @ToString.Exclude
    private List<Education> educations = new ArrayList<>();

    @OneToMany(mappedBy = "resume", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    @ToString.Exclude
    private List<Skill> skills = new ArrayList<>();

    @OneToMany(mappedBy = "resume", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("displayOrder ASC")
    @Builder.Default
    @ToString.Exclude
    private List<Project> projects = new ArrayList<>();

    @OneToMany(mappedBy = "resume", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    @ToString.Exclude
    private List<Certification> certifications = new ArrayList<>();

    @OneToMany(mappedBy = "resume", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    @ToString.Exclude
    private List<Achievement> achievements = new ArrayList<>();

    public enum TemplateType { MODERN, MINIMAL, TECH, EXECUTIVE }
    public enum LayoutType { SINGLE_COLUMN, TWO_COLUMN, SIDEBAR }
    public enum ShareVisibility { PRIVATE, PUBLIC, PASSWORD_PROTECTED }

    public String getFullName() {
        return (firstName != null ? firstName : "") + " " + (lastName != null ? lastName : "");
    }

    public void incrementViewCount() { this.viewCount++; }
    public void incrementDownloadCount() { this.downloadCount++; }
}
