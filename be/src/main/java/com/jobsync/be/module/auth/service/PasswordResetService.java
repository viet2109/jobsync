package com.jobsync.be.module.auth.service;

import com.jobsync.be.common.exception.AppException;
import com.jobsync.be.common.exception.ErrorCode;
import com.jobsync.be.module.auth.entity.PasswordResetToken;
import com.jobsync.be.module.auth.repository.PasswordResetTokenRepository;
import com.jobsync.be.module.auth.utils.SecureTokenUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Service
@RequiredArgsConstructor
public class PasswordResetService {

    private final PasswordResetTokenRepository passwordResetTokenRepository;

    @Value("${jwt.password-reset-token-expiry:1800}")
    private long tokenExpirySeconds;

    @Transactional
    public String issue(Long userId) {
        passwordResetTokenRepository.invalidateAllActiveByUserId(userId);

        String rawToken = SecureTokenUtil.generateRandomToken();
        String tokenHash = SecureTokenUtil.hashToken(rawToken);

        PasswordResetToken token = PasswordResetToken.issue(
                userId, tokenHash, Instant.now().plusSeconds(tokenExpirySeconds)
        );
        passwordResetTokenRepository.save(token);

        return rawToken;
    }

    @Transactional
    public Long consume(String rawToken) {
        PasswordResetToken token = passwordResetTokenRepository.findByToken(SecureTokenUtil.hashToken(rawToken))
                .orElseThrow(() -> new AppException(ErrorCode.PASSWORD_RESET_TOKEN_INVALID));

        if (!token.isValid()) {
            throw new AppException(ErrorCode.PASSWORD_RESET_TOKEN_EXPIRED);
        }

        token.markUsed();
        passwordResetTokenRepository.save(token);

        return token.getUserId();
    }
}