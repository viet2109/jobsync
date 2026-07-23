package com.jobsync.be.common.config;

import com.jobsync.be.common.persistence.BaseEntity;
import com.jobsync.be.common.security.SecurityUtils;
import com.jobsync.be.module.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.domain.AuditorAware;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@Configuration
@EnableJpaAuditing(auditorAwareRef = "auditorProvider")
@RequiredArgsConstructor
public class JpaAuditingConfig {
    private final UserRepository userRepository;

    @Bean
    public AuditorAware<Long> auditorProvider() {
        return () -> SecurityUtils.getCurrentUserId().flatMap(publicId -> userRepository.findByPublicId(publicId).map(BaseEntity::getId));
    }
}
