package com.jobsync.be.module.auth.scheduler.emailverification;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.time.Instant;

@Component
@RequiredArgsConstructor
public class EmailVerificationTokenBatchDeleter {
    private final EmailVerificationTokenBatchExecutor executor;
    private static final int MAX_ITERATIONS = 10_000;

    public int deleteExpiredTokens(Instant now, int batchSize) {
        int totalDeleted = 0, interation = 0;
        int deletedInBatch;
        do {
            deletedInBatch = executor.deleteBatch(now, batchSize);
            totalDeleted += deletedInBatch;
            interation++;
        } while (deletedInBatch == batchSize && interation < MAX_ITERATIONS);
        return totalDeleted;
    }
}
