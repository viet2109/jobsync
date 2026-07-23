package com.jobsync.be.module.auth.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;

@Entity
@Table
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LoginSecurityInfo {

    private static final int MAX_FAILED_ATTEMPTS = 3;
    private static final long LOCK_TIME_DURATION = 15 * 60 * 1000; // 15 minutes in milliseconds

    @Id
    private Long userId;

    @Column(nullable = false)
    @Builder.Default
    private int failedLoginAttempts = 0;

    private Instant lockedUntil;

    private Instant lastFailedLoginAt;

    @UpdateTimestamp
    @Column(nullable = false)
    private Instant updatedAt;

    public static LoginSecurityInfo createFor(Long userId) {
        return LoginSecurityInfo
                .builder()
                .userId(userId)
                .build();
    }

    public boolean recordFailure() {
        this.failedLoginAttempts++;
        this.lastFailedLoginAt = Instant.now();

        if (this.failedLoginAttempts >= MAX_FAILED_ATTEMPTS) {
            this.lockedUntil = Instant.now().plusMillis(LOCK_TIME_DURATION);
            return true;
        }

        return false;
    }

    public void recordSuccess() {
        this.failedLoginAttempts = 0;
        this.lockedUntil = null;
    }

    public boolean isCurrentlyLocked() {
        return this.lockedUntil != null && Instant.now().isBefore(this.lockedUntil);
    }

    public boolean isLockExpired() {
        return this.lockedUntil != null && Instant.now().isAfter(this.lockedUntil);
    }

    public void resetLock() {
        this.failedLoginAttempts = 0;
        this.lockedUntil = null;
    }
}
