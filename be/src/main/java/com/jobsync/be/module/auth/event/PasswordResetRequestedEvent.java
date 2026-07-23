package com.jobsync.be.module.auth.event;

import java.time.Instant;

public record PasswordResetRequestedEvent(
        Long userId,
        String fullName,
        String email,
        String resetToken,
        Instant requestedAt,
        String userAgent,
        String ipAddress
) {
}