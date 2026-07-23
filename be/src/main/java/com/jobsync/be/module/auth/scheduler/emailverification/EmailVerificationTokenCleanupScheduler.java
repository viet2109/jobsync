package com.jobsync.be.module.auth.scheduler.emailverification;

import com.jobsync.be.module.auth.config.TokenCleanupProperties;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import net.javacrumbs.shedlock.spring.annotation.SchedulerLock;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.Instant;

@Slf4j
@Component
@RequiredArgsConstructor
public class EmailVerificationTokenCleanupScheduler {
    private final EmailVerificationTokenBatchDeleter batchDeleter;
    private final TokenCleanupProperties tokenCleanupProperties;

    @Scheduled(cron = "0 30 3 * * *")
    @SchedulerLock(
            name = "cleanExpiredEmailVerificationTokens",
            lockAtMostFor = "${app.token-cleanup.lock-at-most-for}",
            lockAtLeastFor = "${app.token-cleanup.lock-at-least-for}"
    )
    public void cleanExpiredEmailVerificationTokens() {
        long startTime = System.currentTimeMillis();
        Instant cutoff = Instant.now();
        TokenCleanupProperties.EmailVerificationTokenProps emailVerificationTokenProps = tokenCleanupProperties.getEmailVerificationToken();

        int expiredDeleted = batchDeleter.deleteExpiredTokens(cutoff, emailVerificationTokenProps.getBatchSize());

        long durationMs = System.currentTimeMillis() - startTime;

        log.info("EmailVerificationTokenCleanupScheduler completed: expiredDeleted={}, durationMs={}", expiredDeleted, durationMs);
    }
}
