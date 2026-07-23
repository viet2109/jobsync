package com.jobsync.be.module.auth.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Component
@ConfigurationProperties(prefix = "app.token-cleanup")
@Getter
@Setter
public class TokenCleanupProperties {
    private String lockAtMostFor;
    private String lockAtLeastFor;
    private RefreshTokenProps refreshToken = new RefreshTokenProps();
    private EmailVerificationTokenProps emailVerificationToken = new EmailVerificationTokenProps();

    @Getter
    @Setter
    public static class RefreshTokenProps {
        private int auditRetentionDays;
        private int securityRetentionDays;
        private int batchSize;
    }

    @Getter
    @Setter
    public static class EmailVerificationTokenProps {
        private int retentionHours;
        private int batchSize;
    }
}
