package com.jobsync.be.module.auth.repository;

import com.jobsync.be.module.auth.entity.PasswordResetToken;

public interface PasswordResetTokenRepository extends OneTimeTokenRepository<PasswordResetToken> {
}