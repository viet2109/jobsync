package com.jobsync.be.module.auth.scheduler.emailverification;

import com.jobsync.be.module.auth.repository.EmailVerificationTokenRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Component
@RequiredArgsConstructor
public class EmailVerificationTokenBatchExecutor {
    private final EmailVerificationTokenRepository repository;

    @Transactional
    public int deleteBatch(Instant now, int batchSize) {
        List<Long> ids = repository.findCleanupTokenIds(now, batchSize);
        if (ids.isEmpty()) {
            return 0;
        }
        repository.deleteAllByIdInBatch(ids);
        return ids.size();
    }
}
