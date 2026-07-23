package com.jobsync.be.module.auth.service;

import com.jobsync.be.module.auth.entity.LoginSecurityInfo;
import com.jobsync.be.module.auth.repository.LoginSecurityInfoRepository;
import com.jobsync.be.module.user.enums.AccountStatus;
import com.jobsync.be.module.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class LoginSecurityService {

    private final LoginSecurityInfoRepository loginSecurityInfoRepository;
    private final UserRepository userRepository;

    /**
     * Kiểm tra + tự mở khóa nếu hết hạn. Chạy transaction RIÊNG, commit độc lập
     * với login() -> dù login() throw exception sau đó, việc unlock KHÔNG bị cuốn theo rollback.
     */
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public LoginSecurityInfo checkAndAutoUnlock(Long userId) {
        LoginSecurityInfo info = loginSecurityInfoRepository.findByUserId(userId)
                .orElseGet(() -> loginSecurityInfoRepository.save(LoginSecurityInfo.createFor(userId)));

        if (info.isLockExpired()) {
            info.resetLock();
            loginSecurityInfoRepository.save(info);

            userRepository.findById(userId).ifPresent(u -> {
                if (u.getAccountStatus() == AccountStatus.LOCKED) {
                    u.applyStatus(AccountStatus.ACTIVE);
                    userRepository.save(u);
                }
            });
        }
        return info;
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void recordFailure(Long userId) {
        LoginSecurityInfo info = loginSecurityInfoRepository.findByUserId(userId)
                .orElseGet(() -> loginSecurityInfoRepository.save(LoginSecurityInfo.createFor(userId)));

        boolean shouldLock = info.recordFailure();
        loginSecurityInfoRepository.save(info);

        if (shouldLock) {
            userRepository.findById(userId).ifPresent(u -> {
                u.applyStatus(AccountStatus.LOCKED);
                userRepository.save(u);
            });
        }
    }
}