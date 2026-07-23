package com.jobsync.be.module.notification.listener;

import com.jobsync.be.infrastructure.email.EmailMessage;
import com.jobsync.be.infrastructure.email.EmailService;
import com.jobsync.be.infrastructure.email.EmailTemplate;
import com.jobsync.be.infrastructure.email.TemplateRenderer;
import com.jobsync.be.infrastructure.rabbitmq.constant.RabbitMQConstant;
import com.jobsync.be.module.auth.event.UserRegisteredEvent;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

import java.util.Map;

@Component
@RequiredArgsConstructor
public class EmailVerificationListener {
    private final EmailService emailSender;
    private final TemplateRenderer templateRenderer;

    @RabbitListener(queues = RabbitMQConstant.QUEUE_NOTIFICATION_EMAIL_VERIFICATION_REQUESTED)
    public void onUserRegister(UserRegisteredEvent event) {
        String email = event.email();
        String verificationLink = "http://localhost:5173/auth/verify-email?token=" + event.verificationToken();

        String subject = "Verify Your Email Address";
        String body = templateRenderer.render(EmailTemplate.EMAIL_VERIFICATION, Map.of(
                "verifyLink", verificationLink,
                "expiryHours", 24
        ));

        emailSender.send(EmailMessage.builder()
                .to(email)
                .subject(subject)
                .htmlContent(body)
                .build());
    }
}
