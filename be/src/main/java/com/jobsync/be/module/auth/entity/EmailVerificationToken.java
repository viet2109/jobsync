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
@Table(name = "email_verification_tokens",
        indexes = {
                @Index(name = "idx_evt_token", columnList = "token", unique = true),
                @Index(name = "idx_evt_user_id", columnList = "userId")
        }
)
@Getter
@Setter
@SuperBuilder
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class EmailVerificationToken extends OneTimeToken {

    public static EmailVerificationToken issue(Long userId, String tokenHash, Instant expiresAt) {
        return EmailVerificationToken.builder()
                .userId(userId)
                .token(tokenHash)
                .expiresAt(expiresAt)
                .build();
    }

}