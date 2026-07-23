package com.jobsync.be.module.auth.service;

import com.jobsync.be.common.exception.AppException;
import com.jobsync.be.common.exception.ErrorCode;
import com.jobsync.be.common.security.JwtProperties;
import com.jobsync.be.module.auth.entity.RefreshToken;
import com.jobsync.be.module.auth.enums.RevokeReason;
import com.jobsync.be.module.auth.repository.RefreshTokenRepository;
import com.jobsync.be.module.auth.utils.SecureTokenUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Objects;

@Service
@RequiredArgsConstructor
public class RefreshTokenService {

    private final RefreshTokenRepository refreshTokenRepository;
    private final JwtProperties jwtProperties;

    @Transactional
    public String issue(Long userId, String userAgent, String ipAddress) {
        String rawToken = SecureTokenUtil.generateRandomToken();
        String tokenHash = SecureTokenUtil.hashToken(rawToken);
        Instant expiresAt = Instant.now().plusMillis(jwtProperties.getRefreshTokenExpiry());

        RefreshToken entity = RefreshToken.issue(userId, tokenHash, expiresAt, userAgent, ipAddress);
        refreshTokenRepository.save(entity);

        return rawToken;
    }

    /**
     * ROTATION + REUSE DETECTION
     * - Token hợp lệ → revoke ngay, issue token mới (rotation)
     * - Token đã bị revoke nhưng vẫn bị dùng lại → nghi ngờ bị đánh cắp,
     * revoke TOÀN BỘ token của user, buộc đăng nhập lại mọi thiết bị
     */
    @Transactional
    public RotationResult rotate(String rawToken, String userAgent, String ipAddress) {
        String tokenHash = SecureTokenUtil.hashToken(rawToken);

        RefreshToken existing = refreshTokenRepository.findByToken(tokenHash)
                .orElseThrow(() -> new AppException(ErrorCode.REFRESH_TOKEN_INVALID));

        if (existing.getRevokedAt() != null) {
            // token đã revoke trước đó mà vẫn bị dùng → reuse detected
            refreshTokenRepository.revokeAllByUserId(
                    existing.getUserId(), RevokeReason.REUSE_DETECTED
            );
            throw new AppException(ErrorCode.REFRESH_TOKEN_REUSE_DETECTED);
        }

        if (!existing.isValid()) {
            throw new AppException(ErrorCode.REFRESH_TOKEN_EXPIRED);
        }

        existing.revoke(RevokeReason.ROTATED);
        refreshTokenRepository.save(existing);

        String newRawToken = SecureTokenUtil.generateRandomToken();
        String newTokenHash = SecureTokenUtil.hashToken(newRawToken);
        Instant newExpiresAt = Instant.now().plusMillis(jwtProperties.getRefreshTokenExpiry());

        RefreshToken newEntity = RefreshToken.issue(existing.getUserId(), newTokenHash, newExpiresAt, userAgent, ipAddress);
        refreshTokenRepository.save(newEntity);

        return new RotationResult(existing.getUserId(), newRawToken);
    }

    @Transactional
    public void revokeAll(Long userId, RevokeReason revokeReason) {
        refreshTokenRepository.revokeAllByUserId(userId, revokeReason);
    }

    @Transactional
    public void revokeCurrent(String rawToken, Long expectedUserId, RevokeReason revokeReason) {
        if (rawToken == null || rawToken.isBlank()) {
            return;
        }

        String tokenHash = SecureTokenUtil.hashToken(rawToken);
        refreshTokenRepository.findByToken(tokenHash).ifPresent(token -> {
            // Only revoke token belonging to current authenticated user.
            if (!Objects.equals(token.getUserId(), expectedUserId) || token.getRevokedAt() != null) {
                return;
            }
            token.revoke(revokeReason);
            refreshTokenRepository.save(token);
        });
    }

    public record RotationResult(Long userId, String newRawToken) {
    }
}