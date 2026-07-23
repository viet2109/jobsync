// module/auth/listener/AccountStatusChangedListener.java
package com.jobsync.be.module.auth.listener;

import com.jobsync.be.infrastructure.rabbitmq.constant.RabbitMQConstant;
import com.jobsync.be.module.auth.enums.RevokeReason;
import com.jobsync.be.module.auth.service.AuthService;
import com.jobsync.be.module.moderation.event.AccountStatusChangedEvent;
import com.jobsync.be.module.user.enums.AccountStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AccountStatusChangedListener {

    private final AuthService authService;

    @RabbitListener(queues = RabbitMQConstant.QUEUE_AUTH_ACCOUNT_STATUS_CHANGED)
    public void onAccountStatusChanged(AccountStatusChangedEvent event) {
        if (event.newStatus() == AccountStatus.BANNED || event.newStatus() == AccountStatus.SUSPENDED) {
            authService.revokeAllSessions(event.publicId(), RevokeReason.ADMIN_ACTION);
        }
    }
}