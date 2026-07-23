package com.jobsync.be.module.moderation.repository;

import com.jobsync.be.module.moderation.entity.AccountModerationLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AccountModerationLogRepository extends JpaRepository<AccountModerationLog, Long> {
}
