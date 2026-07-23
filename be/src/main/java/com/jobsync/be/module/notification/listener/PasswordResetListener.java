package com.jobsync.be.module.notification.listener;

import com.jobsync.be.infrastructure.email.EmailMessage;
import com.jobsync.be.infrastructure.email.EmailService;
import com.jobsync.be.infrastructure.email.EmailTemplate;
import com.jobsync.be.infrastructure.email.TemplateRenderer;
import com.jobsync.be.infrastructure.rabbitmq.constant.RabbitMQConstant;
import com.jobsync.be.module.auth.event.PasswordResetRequestedEvent;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class PasswordResetListener {
    private final EmailService emailSender;
    private final TemplateRenderer templateRenderer;

    @RabbitListener(queues = RabbitMQConstant.QUEUE_NOTIFICATION_PASSWORD_RESET_REQUESTED)
    public void onPasswordReset(PasswordResetRequestedEvent event) {
        String email = event.email();
        String resetLink = "http://localhost:5173/auth/reset-password?token=" + event.resetToken();

        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss").withZone(ZoneId.systemDefault());

        String subject = "Password Reset Request";
        String body = templateRenderer.render(EmailTemplate.PASSWORD_RESET, Map.of(
                "resetLink", resetLink,
                "fullName", event.fullName(),
                "expiryMinutes", 30,
                "requestedAt", formatter.format(event.requestedAt()),
                "userAgent", event.userAgent(),
                "ipAddress", event.ipAddress()
        ));

        emailSender.send(EmailMessage.builder()
                .to(email)
                .subject(subject)
                .htmlContent(body)
                .build());
    }
}
