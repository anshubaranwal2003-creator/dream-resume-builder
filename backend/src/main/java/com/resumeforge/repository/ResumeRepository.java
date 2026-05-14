package com.resumeforge.repository;

import com.resumeforge.entity.Resume;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ResumeRepository extends JpaRepository<Resume, Long> {

    List<Resume> findByUserIdOrderByUpdatedAtDesc(Long userId);

    Page<Resume> findByUserIdOrderByUpdatedAtDesc(Long userId, Pageable pageable);

    Optional<Resume> findByIdAndUserId(Long id, Long userId);

    Optional<Resume> findByShareToken(String shareToken);

    boolean existsByIdAndUserId(Long id, Long userId);

    @Query("SELECT COUNT(r) FROM Resume r WHERE r.user.id = :userId")
    long countByUserId(@Param("userId") Long userId);

    @Query("SELECT r FROM Resume r WHERE r.user.id = :userId AND r.isDefault = true")
    Optional<Resume> findDefaultByUserId(@Param("userId") Long userId);

    @Modifying
    @Query("UPDATE Resume r SET r.isDefault = false WHERE r.user.id = :userId")
    void clearDefaultForUser(@Param("userId") Long userId);

    @Modifying
    @Query("UPDATE Resume r SET r.viewCount = r.viewCount + 1 WHERE r.id = :id")
    void incrementViewCount(@Param("id") Long id);

    @Modifying
    @Query("UPDATE Resume r SET r.downloadCount = r.downloadCount + 1 WHERE r.id = :id")
    void incrementDownloadCount(@Param("id") Long id);

    @Query("""
        SELECT r FROM Resume r
        WHERE r.user.id = :userId
        AND (LOWER(r.title) LIKE LOWER(CONCAT('%', :query, '%'))
             OR LOWER(r.jobTitle) LIKE LOWER(CONCAT('%', :query, '%')))
        ORDER BY r.updatedAt DESC
        """)
    List<Resume> searchByUser(@Param("userId") Long userId,
                               @Param("query") String query);

    @Query("SELECT AVG(r.lastAtsScore) FROM Resume r WHERE r.user.id = :userId AND r.lastAtsScore IS NOT NULL")
    Double avgAtsScoreByUser(@Param("userId") Long userId);
}
