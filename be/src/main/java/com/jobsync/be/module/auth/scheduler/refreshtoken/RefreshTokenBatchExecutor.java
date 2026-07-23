package com.jobsync.be.module.auth.scheduler.refreshtoken;

import com.jobsync.be.module.auth.repository.RefreshTokenRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.function.Supplier;

@Component
@RequiredArgsConstructor
public class RefreshTokenBatchExecutor {
    private final RefreshTokenRepository repository;

    @Transactional
    public int deleteExpiredRefreshTokens(int batchSize) {
        return executeBatch(() -> repository.findExpiredIds(batchSize));
    }

    @Transactional
    public int deleteRoutineRevoked(Instant cutoff, int batchSize) {
        return executeBatch(() -> repository.findRoutineRevokedIds(cutoff, batchSize));
    }

    @Transactional
    public int deleteSecurityRevoked(Instant cutoff, int batchSize) {
        return executeBatch(() -> repository.findSecurityRevokedIds(cutoff, batchSize));
    }

    private int executeBatch(Supplier<List<Long>> idFetcher) {
        List<Long> ids = idFetcher.get();
        if (ids.isEmpty()) {
            return 0;
        }
        repository.deleteAllByIdInBatch(ids);
        return ids.size();
    }
}
