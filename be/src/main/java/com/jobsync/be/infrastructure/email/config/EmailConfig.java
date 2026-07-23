package com.jobsync.be.infrastructure.email.config;

import com.jobsync.be.infrastructure.email.EmailProperties;
import com.jobsync.be.infrastructure.email.EmailService;
import com.jobsync.be.infrastructure.email.impl.BrevoEmailService;
import com.jobsync.be.infrastructure.email.impl.SmtpEmailService;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.web.client.RestClient;

@Configuration
@EnableConfigurationProperties(EmailProperties.class)
public class EmailConfig {

    @Bean
    @ConditionalOnProperty(name = "email.provider", havingValue = "smtp")
    public EmailService smtpEmailService(JavaMailSender mailSender, EmailProperties properties) {
        return new SmtpEmailService(mailSender, properties);
    }

    @Bean
    @ConditionalOnProperty(name = "email.provider", havingValue = "brevo")
    public EmailService brevoEmailService(RestClient brevoRestClient, EmailProperties properties) {
        return new BrevoEmailService(brevoRestClient, properties);
    }
}