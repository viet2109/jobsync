package com.jobsync.be.common.security;

import com.jobsync.be.infrastructure.redis.TokenInvalidationService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.oauth2.core.OAuth2Error;
import org.springframework.security.oauth2.core.OAuth2TokenValidator;
import org.springframework.security.oauth2.core.OAuth2TokenValidatorResult;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Component;

import java.time.Instant;

@Component
@RequiredArgsConstructor
public class TokenInvalidationValidator implements OAuth2TokenValidator<Jwt> {
    private final TokenInvalidationService tokenInvalidationService;

    @Override
    public OAuth2TokenValidatorResult validate(Jwt token) {
        String publicId = token.getSubject();
        Instant issuedAt = token.getIssuedAt();
        if (issuedAt != null && tokenInvalidationService.isTokenInvalid(publicId, issuedAt)) {
            OAuth2Error error = new OAuth2Error("token_revoked", "The token has been revoked.", null);
            return OAuth2TokenValidatorResult.failure(error);
        }
        return OAuth2TokenValidatorResult.success();
    }
}
