package com.jobsync.be.infrastructure.redis;

import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;

@Service
@RequiredArgsConstructor
public class TokenInvalidationService {
    private static final String PREFIX = "token-invalid-after:";
    private final StringRedisTemplate redisTemplate;

    public void invalidateTokensIssuedBefore(String publicId, Instant cutoff, long ttlSeconds) {
        redisTemplate.opsForValue()
                .set(PREFIX + publicId,
                        String.valueOf(cutoff.getEpochSecond()),
                        Duration.ofSeconds(ttlSeconds));
    }

    public boolean isTokenInvalid(String publicId, Instant issuedAt) {
        String value = redisTemplate.opsForValue().get(PREFIX + publicId);
        if (value == null) return false;
        long cutoffEpochSecond = Long.parseLong(value);
        return issuedAt.getEpochSecond() < cutoffEpochSecond;
    }
}
