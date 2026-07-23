package com.jobsync.be.module.moderation.service;

import com.jobsync.be.common.exception.AppException;
import com.jobsync.be.common.exception.ErrorCode;
import com.jobsync.be.infrastructure.rabbitmq.constant.RabbitMQConstant;
import com.jobsync.be.infrastructure.rabbitmq.publisher.EventPublisher;
import com.jobsync.be.module.moderation.entity.AccountModerationLog;
import com.jobsync.be.module.moderation.event.AccountStatusChangedEvent;
import com.jobsync.be.module.moderation.repository.AccountModerationLogRepository;
import com.jobsync.be.module.user.entity.User;
import com.jobsync.be.module.user.enums.AccountStatus;
import com.jobsync.be.module.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AccountModerationService {

    private final UserRepository userRepository;
    private final AccountModerationLogRepository logRepository;
    private final EventPublisher eventPublisher;

    @Transactional
    public void suspend(Long userId, Long adminId, String reason) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        AccountStatus previous = user.getAccountStatus();
        user.applyStatus(AccountStatus.SUSPENDED);
        userRepository.save(user);

        logRepository.save(AccountModerationLog.record(
                userId, previous, AccountStatus.SUSPENDED, adminId, reason
        ));

        // ✅ revoke ngay — không chờ access token tự hết hạn
        eventPublisher.publish("account.status-changed",
                new AccountStatusChangedEvent(user.getPublicId(), AccountStatus.SUSPENDED)
        );

    }

    @Transactional
    public void ban(Long userId, Long adminId, String reason) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        AccountStatus previous = user.getAccountStatus();
        user.applyStatus(AccountStatus.BANNED);
        userRepository.save(user);

        logRepository.save(AccountModerationLog.record(
                userId, previous, AccountStatus.BANNED, adminId, reason
        ));

        eventPublisher.publish(RabbitMQConstant.ROUTING_KEY_ACCOUNT_STATUS_CHANGED,
                new AccountStatusChangedEvent(user.getPublicId(), AccountStatus.BANNED)
        );
    }
}