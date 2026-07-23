package com.jobsync.be.module.auth.entity;

import com.jobsync.be.common.persistence.BaseEntity;
import com.jobsync.be.module.auth.enums.RevokeReason;
import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@Entity
@Table(
        name = "refresh_tokens",
        indexes = {
                @Index(name = "idx_refresh_token", columnList = "token", unique = true),
                @Index(name = "idx_refresh_token_user", columnList = "user_id"),
                @Index(name = "idx_refresh_token_expires", columnList = "expires_at")
        }
)
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor(access = AccessLevel.PRIVATE)
@Builder(access = AccessLevel.PRIVATE)
public class RefreshToken extends BaseEntity {

    @Column(nullable = false)
    private Long userId;

    @Column(nullable = false, unique = true)
    private String token;

    @Column(nullable = false)
    private Instant issuedAt;

    @Column(nullable = false)
    private Instant expiresAt;

    private Instant revokedAt;

    @Enumerated(EnumType.STRING)
    private RevokeReason revokedReason;

    private String userAgent;

    private String ipAddress;

    public static RefreshToken issue(Long userId, String tokenHash,
                                     Instant expiresAt,
                                     String userAgent, String ipAddress) {
        return RefreshToken.builder()
                .userId(userId)
                .token(tokenHash)
                .issuedAt(Instant.now())
                .expiresAt(expiresAt)
                .userAgent(userAgent)
                .ipAddress(ipAddress)
                .build();
    }

    public boolean isValid() {
        return revokedAt == null && expiresAt.isAfter(Instant.now());
    }

    public void revoke(RevokeReason reason) {
        this.revokedAt = Instant.now();
        this.revokedReason = reason;
    }
}