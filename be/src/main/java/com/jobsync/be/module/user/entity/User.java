package com.jobsync.be.module.user.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.github.f4b6a3.ulid.UlidCreator;
import com.jobsync.be.common.exception.AppException;
import com.jobsync.be.common.exception.ErrorCode;
import com.jobsync.be.common.persistence.BaseEntity;
import com.jobsync.be.module.user.enums.AccountStatus;
import com.jobsync.be.module.user.enums.UserRole;
import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.ToString;
import lombok.experimental.SuperBuilder;

import java.time.Instant;

@Entity
@Table(name = "users",
        indexes = {
                @Index(name = "idx_user_email", columnList = "email", unique = true),
                @Index(name = "idx_user_public_id", columnList = "publicId", unique = true),
                @Index(name = "idx_user_role_status", columnList = "role, account_status"),
        }
)
@Getter
@NoArgsConstructor
@SuperBuilder
@ToString(callSuper = true)
public class User extends BaseEntity {
    @Column(
            nullable = false,
            unique = true,
            updatable = false,
            length = 26
    )
    @ToString.Include
    private String publicId;

    @Column(nullable = false, length = 100)
    private String firstName;

    @Column(nullable = false, length = 100)
    private String lastName;

    @Column(nullable = false, unique = true)
    @ToString.Include
    private String email;

    @JsonIgnore
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private UserRole role = UserRole.CANDIDATE;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private AccountStatus accountStatus = AccountStatus.PENDING_VERIFICATION;

    @Column(nullable = false)
    @Builder.Default
    private boolean emailVerified = false;

    private Instant lastLoginAt;

    @Version
    private Long version;

    public static User register(String email, String firstName, String lastName, String password, UserRole role) {
        return User.builder()
                .publicId(UlidCreator.getUlid().toString())
                .firstName(firstName)
                .lastName(lastName)
                .email(email)
                .password(password)
                .role(role)
                .build();
    }

    public static User registerVerified(String email, String firstName, String lastName, String password, UserRole role) {
        User user = register(email, firstName, lastName, password, role);
        user.accountStatus = AccountStatus.ACTIVE;
        user.emailVerified = true;
        return user;
    }

    public void markEmailVerified() {
        if (this.accountStatus != AccountStatus.PENDING_VERIFICATION) {
            throw new AppException(ErrorCode.INVALID_STATUS_TRANSITION);
        }
        this.emailVerified = true;
        this.accountStatus = AccountStatus.ACTIVE;
    }

    public void changePassword(String newPassword) {
        this.password = newPassword;
    }

    public String getFullName() {
        return firstName + " " + lastName;
    }

    public void recordLastLogin() {
        this.lastLoginAt = Instant.now();
    }

    public void applyStatus(AccountStatus accountStatus) {
        if (this.accountStatus == AccountStatus.BANNED) throw new AppException(ErrorCode.ACCOUNT_BANNED);
        this.accountStatus = accountStatus;
    }

    public void deactivate() {
        if (this.accountStatus == AccountStatus.BANNED) throw new AppException(ErrorCode.ACCOUNT_BANNED);
        this.accountStatus = AccountStatus.DEACTIVATED;
    }

    public void reactivate() {
        if (this.accountStatus != AccountStatus.DEACTIVATED)
            throw new AppException(ErrorCode.INVALID_STATUS_TRANSITION);
        this.accountStatus = AccountStatus.ACTIVE;
    }

    public boolean isActive() {
        return accountStatus == AccountStatus.ACTIVE;
    }

    public boolean isBanned() {
        return accountStatus == AccountStatus.BANNED;
    }

    public boolean isSuspended() {
        return accountStatus == AccountStatus.SUSPENDED;
    }

    public boolean isLocked() {
        return accountStatus == AccountStatus.LOCKED;
    }

    public boolean isCandidate() {
        return role == UserRole.CANDIDATE;
    }

    public boolean idRecruiter() {
        return role == UserRole.RECRUITER;
    }

    public boolean isAdmin() {
        return role == UserRole.ADMIN;
    }

    public boolean canLogin() {
        return this.accountStatus == AccountStatus.ACTIVE;
    }
}
