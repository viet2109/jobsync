package com.jobsync.be.module.auth.scheduler.refreshtoken;

import com.jobsync.be.module.auth.config.TokenCleanupProperties;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import net.javacrumbs.shedlock.spring.annotation.SchedulerLock;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.time.temporal.ChronoUnit;

@Slf4j
@Component
@RequiredArgsConstructor
public class RefreshTokenCleanupScheduler {
    private final RefreshTokenBatchDeleter refreshTokenBatchDeleter;
    private final TokenCleanupProperties tokenCleanupProperties;

    @Scheduled(cron = "0 0 3 * * *")
    @SchedulerLock(
            name = "cleanExpiredRefreshTokens",
            lockAtMostFor = "${app.token-cleanup.lock-at-most-for}",
            lockAtLeastFor = "${app.token-cleanup.lock-at-least-for}"
    )
    public void cleanExpiredRefreshTokens() {
        long startTime = System.currentTimeMillis();
        Instant now = Instant.now();
        TokenCleanupProperties.RefreshTokenProps refreshTokenProps = tokenCleanupProperties.getRefreshToken();

        int expiredDeleted = refreshTokenBatchDeleter.deleteExpiredRefreshTokens(refreshTokenProps.getBatchSize());
        int routineDeleted = refreshTokenBatchDeleter.deleteRoutineRevoked(now.minus(refreshTokenProps.getAuditRetentionDays(), ChronoUnit.DAYS), expiredDeleted);
        int securityDeleted = refreshTokenBatchDeleter.deleteSecurityRevoked(now.minus(refreshTokenProps.getSecurityRetentionDays(), ChronoUnit.DAYS), expiredDeleted + routineDeleted);

        long durationMs = System.currentTimeMillis() - startTime;

        log.info("RefreshTokenCleanupScheduler completed: expiredDeleted={}, routineDeleted={}, securityDeleted={}, durationMs={}", expiredDeleted, routineDeleted, securityDeleted, durationMs);
    }
}
