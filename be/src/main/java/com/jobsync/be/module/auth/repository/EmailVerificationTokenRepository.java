package com.jobsync.be.module.auth.repository;

import com.jobsync.be.module.auth.entity.EmailVerificationToken;
import org.springframework.stereotype.Repository;

@Repository
public interface EmailVerificationTokenRepository extends OneTimeTokenRepository<EmailVerificationToken> {
}