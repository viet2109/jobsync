package com.jobsync.be.module.auth.repository;

import com.jobsync.be.module.auth.entity.OneTimeToken;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.NoRepositoryBean;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

@NoRepositoryBean
public interface OneTimeTokenRepository<T extends OneTimeToken> extends JpaRepository<T, Long> {

    Optional<T> findByToken(String token);

    @Modifying
    @Query("update #{#entityName} t set t.usedAt = current_timestamp " +
            "where t.userId = :userId and t.usedAt is null")
    void invalidateAllActiveByUserId(@Param("userId") Long userId);

    @Query(value = """
            SELECT id FROM #{#entityName}
            WHERE used_at IS NOT NULL OR expires_at < :cutoff
            LIMIT :batchSize
            """, nativeQuery = true)
    List<Long> findCleanupTokenIds(@Param("cutoff") Instant cutoff, @Param("batchSize") int batchSize);
}
