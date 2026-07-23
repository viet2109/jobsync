package com.jobsync.be.infrastructure.email.impl;

import com.jobsync.be.common.exception.AppException;
import com.jobsync.be.common.exception.ErrorCode;
import com.jobsync.be.infrastructure.email.EmailMessage;
import com.jobsync.be.infrastructure.email.EmailProperties;
import com.jobsync.be.infrastructure.email.EmailService;
import io.github.resilience4j.bulkhead.annotation.Bulkhead;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.ratelimiter.annotation.RateLimiter;
import io.github.resilience4j.retry.annotation.Retry;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

@Slf4j
@RequiredArgsConstructor
public class BrevoEmailService implements EmailService {

    private final RestClient brevoRestClient;
    private final EmailProperties properties;

    @Override
    @CircuitBreaker(name = "brevoApi", fallbackMethod = "sendFallback")
    @Retry(name = "brevoApi")
    @Bulkhead(name = "brevoApi")
    @RateLimiter(name = "brevoApi")
    public void send(EmailMessage message) {
        log.info("Email property: api-key: {}, name: {}, email: {}", properties.getBrevo().getApiKey(), properties.getFromName(), properties.getFromAddress());
        Map<String, Object> payload = Map.of(
                "sender", Map.of(
                        "name", properties.getFromName(),
                        "email", properties.getFromAddress()
                ),
                "to", List.of(Map.of("email", message.getTo())),
                "cc", buildRecipientList(message.getCc()),
                "bcc", buildRecipientList(message.getBcc()),
                "subject", message.getSubject(),
                "htmlContent", message.getHtmlContent()
        );

        brevoRestClient.post()
                .uri("")
                .header("api-key", properties.getBrevo().getApiKey())
                .accept(MediaType.APPLICATION_JSON)
                .contentType(MediaType.APPLICATION_JSON)
                .body(payload)
                .retrieve()
                .toBodilessEntity();

        log.info("Email sent via Brevo: to={}, subject={}", message.getTo(), message.getSubject());
    }

    public void sendFallback(EmailMessage message, Throwable throwable) {
        log.error("Brevo unavailable, could not send email to {}: {}", message.getTo(), throwable.getMessage());
        throw new AppException(ErrorCode.EMAIL_SEND_FAILED, throwable);
    }

    private List<Map<String, String>> buildRecipientList(List<String> recipients) {
        return recipients.stream()
                .map(email -> Map.of("email", email))
                .toList();
    }
}