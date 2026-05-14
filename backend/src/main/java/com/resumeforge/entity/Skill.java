package com.resumeforge.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "skills")
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class Skill {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private SkillCategory category = SkillCategory.TECHNICAL;

    @Column(name = "proficiency_level")
    @Builder.Default
    private Integer proficiencyLevel = 3;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "resume_id", nullable = false)
    @ToString.Exclude
    private Resume resume;

    public enum SkillCategory {
        TECHNICAL, FRAMEWORK, DATABASE, CLOUD, DEVOPS,
        LANGUAGE, SOFT_SKILL, TOOL, OTHER
    }
}
