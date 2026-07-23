package com.jobsync.be.module.auth.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Index;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

import java.time.Instant;

@Entity
@Table(
        name = "password_reset_tokens",
        indexes = {
                @Index(name = "idx_password_reset_token", columnList = "token", unique = true),
                @Index(name = "idx_password_reset_user", columnList = "user_id")
        }
)
@Getter
@Setter
@SuperBuilder
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class PasswordResetToken extends OneTimeToken {

    public static PasswordResetToken issue(Long userId, String tokenHash, Instant expiresAt) {
        return PasswordResetToken.builder()
                .userId(userId)
                .token(tokenHash)
                .expiresAt(expiresAt)
                .build();
    }

}