package com.jobsync.be.module.auth.scheduler.refreshtoken;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.function.Supplier;

@Component
@RequiredArgsConstructor
public class RefreshTokenBatchDeleter {
    private final RefreshTokenBatchExecutor refreshTokenBatchExecutor;
    private static final int MAX_ITERATIONS = 10_000;

    public int deleteExpiredRefreshTokens(int batchSize) {
        return deletedInBatch(() -> refreshTokenBatchExecutor.deleteExpiredRefreshTokens(batchSize), MAX_ITERATIONS);
    }

    public int deleteRoutineRevoked(Instant cutoff, int batchSize) {
        return deletedInBatch(() -> refreshTokenBatchExecutor.deleteRoutineRevoked(cutoff, batchSize), batchSize);
    }

    public int deleteSecurityRevoked(Instant cutoff, int batchSize) {
        return deletedInBatch(() -> refreshTokenBatchExecutor.deleteSecurityRevoked(cutoff, batchSize), batchSize);
    }

    private int deletedInBatch(Supplier<Integer> supplier, int batchSize) {
        int totalDeleted = 0, interation = 0;
        int deletedInBatch;
        do {
            deletedInBatch = supplier.get();
            totalDeleted += deletedInBatch;
            interation++;
        } while (deletedInBatch == batchSize && interation < MAX_ITERATIONS);
        return totalDeleted;
    }

}
