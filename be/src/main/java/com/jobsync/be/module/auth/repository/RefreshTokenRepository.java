// module/auth/repository/RefreshTokenRepository.java
package com.jobsync.be.module.auth.repository;

import com.jobsync.be.module.auth.entity.RefreshToken;
import com.jobsync.be.module.auth.enums.RevokeReason;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

public interface RefreshTokenRepository extends JpaRepository<RefreshToken, Long> {

    Optional<RefreshToken> findByToken(String token);

    @Modifying
    @Query("UPDATE RefreshToken r SET r.revokedAt = current_timestamp , r.revokedReason = :reason " +
            "WHERE r.userId = :userId AND r.revokedAt IS NULL")
    void revokeAllByUserId(@Param("userId") Long userId,
                           @Param("reason") RevokeReason reason);

    /**
     * Token hết hạn tự nhiên nhưng CHƯA từng bị revoke (revokedAt IS NULL).
     * Không cần giữ để audit — đơn giản là "hết hạn tự nhiên", không phải sự kiện bảo mật.
     */
    @Query(value = """
            SELECT id FROM refresh_tokens
            WHERE revoked_at IS NULL AND expires_at < current_timestamp
            LIMIT :batchSize
            """, nativeQuery = true)
    List<Long> findExpiredIds(@Param("batchSize") int batchSize);

    /**
     * Token bị revoke do ROTATED hoặc LOGOUT — sự kiện "bình thường",
     * giữ lại một khoảng ngắn để audit rồi xóa.
     */
    @Query(value = """
            SELECT id FROM refresh_tokens
            WHERE revoked_reason IN ('ROTATED', 'LOGOUT')
              AND revoked_at < :cutoff
            LIMIT :batchSize
            """, nativeQuery = true)
    List<Long> findRoutineRevokedIds(@Param("cutoff") Instant cutoff, @Param("batchSize") int batchSize);

    /**
     * Token bị revoke do sự kiện BẢO MẬT — REUSE_DETECTED, ADMIN_ACTION, PASSWORD_CHANGED.
     * Giữ lâu hơn để phục vụ điều tra nếu có report từ user.
     */
    @Query(value = """
            SELECT id FROM refresh_tokens
            WHERE revoked_reason IN ('REUSE_DETECTED', 'ADMIN_ACTION', 'PASSWORD_CHANGED')
              AND revoked_at < :cutoff
            LIMIT :batchSize
            """, nativeQuery = true)
    List<Long> findSecurityRevokedIds(@Param("cutoff") Instant cutoff, @Param("batchSize") int batchSize);
}