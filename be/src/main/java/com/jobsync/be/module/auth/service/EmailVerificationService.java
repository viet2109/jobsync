package com.jobsync.be.module.auth.service;

import com.jobsync.be.common.exception.AppException;
import com.jobsync.be.common.exception.ErrorCode;
import com.jobsync.be.module.auth.entity.EmailVerificationToken;
import com.jobsync.be.module.auth.repository.EmailVerificationTokenRepository;
import com.jobsync.be.module.auth.utils.SecureTokenUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.Instant;

/**
 * Cùng pattern với RefreshTokenService: opaque random token, chỉ lưu hash trong DB.
 */
@Service
@RequiredArgsConstructor
public class EmailVerificationService {

    private static final Duration TOKEN_EXPIRY = Duration.ofHours(24);

    private final EmailVerificationTokenRepository repository;

    @Transactional
    public String issue(Long userId) {
        // resend -> vô hiệu hóa token cũ trước, tránh nhiều token cùng sống song song
        repository.invalidateAllActiveByUserId(userId);

        String rawToken = SecureTokenUtil.generateRandomToken();
        String tokenHash = SecureTokenUtil.hashToken(rawToken);
        Instant expiresAt = Instant.now().plus(TOKEN_EXPIRY);

        repository.save(EmailVerificationToken.issue(userId, tokenHash, expiresAt));
        return rawToken;
    }

    /**
     * @return userId nếu token hợp lệ và chưa từng được dùng
     */
    @Transactional
    public Long consume(String rawToken) {
        String tokenHash = SecureTokenUtil.hashToken(rawToken);

        EmailVerificationToken token = repository.findByToken(tokenHash)
                .orElseThrow(() -> new AppException(ErrorCode.INVALID_TOKEN));

        if (!token.isValid()) {
            throw new AppException(ErrorCode.INVALID_TOKEN);
        }

        token.markUsed();
        repository.save(token);

        return token.getUserId();
    }
}