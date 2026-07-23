package com.jobsync.be.module.moderation.entity;

import com.jobsync.be.module.user.enums.AccountStatus;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(
        indexes = {
                @Index(name = "idx_moderation_user_id", columnList = "user_id")
        }
)
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor(access = AccessLevel.PRIVATE)
@Builder(access = AccessLevel.PRIVATE)
public class AccountModerationLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // chỉ lưu Long, KHÔNG @ManyToOne trỏ sang User
    // → tránh module/moderation phụ thuộc Entity của module/user qua JPA relationship
    @Column(nullable = false)
    private Long userId;

    @Enumerated(EnumType.STRING)
    private AccountStatus fromStatus;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private AccountStatus toStatus;

    // null nếu hệ thống tự động thực hiện (ví dụ: tự LOCK do login fail)
    private Long actionByUserId;

    @Column(nullable = false, length = 500)
    private String reason;

    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    // ── factory ─────────────────────────────────────────────────────────

    public static AccountModerationLog record(Long userId,
                                              AccountStatus fromStatus,
                                              AccountStatus toStatus,
                                              Long actionByUserId,
                                              String reason) {
        return AccountModerationLog.builder()
                .userId(userId)
                .fromStatus(fromStatus)
                .toStatus(toStatus)
                .actionByUserId(actionByUserId)
                .reason(reason)
                .build();
    }

    // ── query methods ────────────────────────────────────────────────────

    public boolean isSystemAction() {
        return actionByUserId == null;
    }

    public boolean isAdminAction() {
        return actionByUserId != null;
    }
}