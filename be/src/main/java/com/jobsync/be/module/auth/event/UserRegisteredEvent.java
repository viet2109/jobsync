package com.jobsync.be.module.auth.event;

import java.time.Instant;

public record UserRegisteredEvent(
        Long userId,
        String email,
        String verificationToken,
        Instant requestedAt
) {
}
