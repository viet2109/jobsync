package com.jobsync.be.module.auth.entity;

import com.jobsync.be.common.persistence.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.MappedSuperclass;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

import java.time.Instant;

@MappedSuperclass
@Getter
@Setter
@SuperBuilder
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public abstract class OneTimeToken extends BaseEntity {

    @Column(nullable = false)
    protected Long userId;

    @Column(nullable = false, unique = true)
    protected String token;

    @Column(nullable = false)
    protected Instant expiresAt;

    protected Instant usedAt;

    public boolean isValid() {
        return usedAt == null && Instant.now().isBefore(expiresAt);
    }

    public void markUsed() {
        this.usedAt = Instant.now();
    }
}