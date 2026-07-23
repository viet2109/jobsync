package com.jobsync.be.infrastructure.email.impl;

import com.jobsync.be.common.exception.AppException;
import com.jobsync.be.common.exception.ErrorCode;
import com.jobsync.be.infrastructure.email.EmailMessage;
import com.jobsync.be.infrastructure.email.EmailProperties;
import com.jobsync.be.infrastructure.email.EmailService;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.retry.annotation.Retry;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;

@Slf4j
@RequiredArgsConstructor
public class SmtpEmailService implements EmailService {

    private final JavaMailSender mailSender;
    private final EmailProperties properties;

    @Override
    @CircuitBreaker(name = "smtpProvider", fallbackMethod = "sendFallback")
    @Retry(name = "smtpProvider")
    public void send(EmailMessage message) {
        try {
            MimeMessage mimeMessage = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true, "UTF-8");

            helper.setFrom(properties.getFromAddress(), properties.getFromName());
            helper.setTo(message.getTo());
            helper.setSubject(message.getSubject());
            helper.setText(message.getHtmlContent(), true);

            if (!message.getCc().isEmpty()) {
                helper.setCc(message.getCc().toArray(new String[0]));
            }
            if (!message.getBcc().isEmpty()) {
                helper.setBcc(message.getBcc().toArray(new String[0]));
            }

            mailSender.send(mimeMessage);
            log.info("Email sent via SMTP: to={}, subject={}", message.getTo(), message.getSubject());

        } catch (Exception e) {
            log.error("SMTP send failed: to={}", message.getTo(), e);
            throw new AppException(ErrorCode.EMAIL_SEND_FAILED, e);
        }
    }

    public void sendFallback(EmailMessage message, Throwable throwable) {
        log.error("SMTP unavailable, could not send email to {}: {}", message.getTo(), throwable.getMessage());
        throw new AppException(ErrorCode.EMAIL_SEND_FAILED, throwable);
    }
}