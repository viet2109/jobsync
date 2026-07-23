package com.jobsync.be.module.auth.service;

import com.jobsync.be.common.exception.AppException;
import com.jobsync.be.common.exception.ErrorCode;
import com.jobsync.be.common.security.JwtProperties;
import com.jobsync.be.infrastructure.rabbitmq.constant.RabbitMQConstant;
import com.jobsync.be.infrastructure.rabbitmq.publisher.EventPublisher;
import com.jobsync.be.infrastructure.redis.TokenInvalidationService;
import com.jobsync.be.module.auth.dto.internal.AuthResult;
import com.jobsync.be.module.auth.dto.request.RegisterRequest;
import com.jobsync.be.module.auth.dto.response.RegisterResponse;
import com.jobsync.be.module.auth.entity.LoginSecurityInfo;
import com.jobsync.be.module.auth.enums.RevokeReason;
import com.jobsync.be.module.auth.event.PasswordResetRequestedEvent;
import com.jobsync.be.module.auth.event.UserRegisteredEvent;
import com.jobsync.be.module.auth.repository.LoginSecurityInfoRepository;
import com.jobsync.be.module.user.entity.User;
import com.jobsync.be.module.user.enums.AccountStatus;
import com.jobsync.be.module.user.enums.UserRole;
import com.jobsync.be.module.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Optional;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    // bcrypt hash "giả" — dùng để equalize thời gian phản hồi khi email không tồn tại,
    // tránh timing side-channel lộ thông tin "email này có đăng ký hay không"
    private static final String DUMMY_BCRYPT_HASH =
            "$2a$12$abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUV";

    private final UserRepository userRepository;
    private final LoginSecurityInfoRepository loginSecurityInfoRepository;
    private final PasswordEncoder passwordEncoder;
    private final TokenService tokenService;
    private final RefreshTokenService refreshTokenService;
    private final LoginSecurityService loginSecurityService;
    private final TokenInvalidationService tokenInvalidationService;
    private final JwtProperties jwtProperties;
    private final EmailVerificationService emailVerificationService;
    private final EventPublisher eventPublisher;
    private final PasswordResetService passwordResetService;

    // ── register ──────────────────────────────────────────────────────────

    @Transactional
    public RegisterResponse register(RegisterRequest request) {
        String email = request.getEmail();
        String password = request.getPassword();
        UserRole role = request.getRole();

        Optional<User> existing = userRepository.findByEmail(email);

        if (existing.isPresent()) {
            User existingUser = existing.get();

            if (existingUser.getAccountStatus() == AccountStatus.PENDING_VERIFICATION) {
                // Email đã đăng ký nhưng chưa verify — KHÔNG tạo User mới,
                // KHÔNG báo lỗi "đã tồn tại" (gây bối rối), chỉ resend token mới
                return resendVerification(existingUser);
            }

            // ACTIVE, SUSPENDED, BANNED, DEACTIVATED, LOCKED — không cho đăng ký lại
            throw new AppException(ErrorCode.EMAIL_ALREADY_EXISTS);
        }

        User user = User.register(email, request.getFirstName(), request.getLastName(), passwordEncoder.encode(password), role);
        try {
            userRepository.save(user);
        } catch (DataIntegrityViolationException e) {
            // fallback race condition: 2 request cùng email pass existsByEmail() gần như đồng thời
            throw new AppException(ErrorCode.EMAIL_ALREADY_EXISTS);
        }
        loginSecurityInfoRepository.save(LoginSecurityInfo.createFor(user.getId()));

        String verificationToken = emailVerificationService.issue(user.getId());

        // side-effect (gửi email) -> RabbitMQ, để module/notification tự xử lý (Rule 1: qua event)
        eventPublisher.publish(RabbitMQConstant.ROUTING_KEY_USER_REGISTERED,
                new UserRegisteredEvent(user.getId(), user.getEmail(), verificationToken, Instant.now()));

        return RegisterResponse.builder()
                .email(user.getEmail())
                .message("Đăng ký thành công. Vui lòng kiểm tra email để xác thực tài khoản trước khi đăng nhập.")
                .build();
    }

    private RegisterResponse resendVerification(User user) {
        String verificationToken = emailVerificationService.issue(user.getId());

        eventPublisher.publish(RabbitMQConstant.ROUTING_KEY_USER_REGISTERED,
                new UserRegisteredEvent(user.getId(), user.getEmail(), verificationToken, Instant.now()));

        return RegisterResponse.builder()
                .email(user.getEmail())
                .message("Email này đã đăng ký nhưng chưa xác thực. Chúng tôi đã gửi lại email xác thực mới.")
                .build();
    }

    // ── verify email ──────────────────────────────────────────────────────

    @Transactional
    public void verifyEmail(String verificationToken) {
        Long userId = emailVerificationService.consume(verificationToken);

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        user.markEmailVerified(); // entity tự validate: chỉ chuyển được từ PENDING_VERIFICATION
        userRepository.save(user);
    }

    // ── login ─────────────────────────────────────────────────────────────

    @Transactional
    public AuthResult login(String email, String rawPassword,
                            String userAgent, String ipAddress) {
        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isEmpty()) {
            // vẫn chạy bcrypt trên hash giả để thời gian phản hồi tương đương
            // trường hợp "email tồn tại nhưng sai password" — chống timing attack dò email
            passwordEncoder.matches(rawPassword, DUMMY_BCRYPT_HASH);
            throw new AppException(ErrorCode.INVALID_CREDENTIALS);
        }

        User user = userOpt.get();

        LoginSecurityInfo securityInfo = loginSecurityService.checkAndAutoUnlock(user.getId());

        // Check lock TRƯỚC password — hợp lý vì đây là rate-limiting,
        // không cần tốn công verify password nếu đã biết chắc đang khóa
        if (securityInfo.isCurrentlyLocked()) {
            throw new AppException(ErrorCode.ACCOUNT_LOCKED);
        }

        if (!passwordEncoder.matches(rawPassword, user.getPassword())) {
            loginSecurityService.recordFailure(user.getId());
            log.info("Password incorrect for user {}", user.getId());
            throw new AppException(ErrorCode.INVALID_CREDENTIALS);
        }

        // Chỉ khi password ĐÚNG mới tiết lộ trạng thái BANNED/SUSPENDED/DEACTIVATED/
        // PENDING_VERIFICATION — vì lúc này đã chứng minh biết đúng password,
        // không còn nguy cơ "dò email" qua thông tin trạng thái tài khoản
        if (user.getAccountStatus() != AccountStatus.ACTIVE) {
            throw mapStatusToException(user.getAccountStatus());
        }

        securityInfo.recordSuccess();
        user.recordLastLogin();
        loginSecurityInfoRepository.save(securityInfo);
        userRepository.save(user);

        return issueAuthResult(user, userAgent, ipAddress);
    }

    // ── refresh ───────────────────────────────────────────────────────────

    @Transactional
    public AuthResult refresh(String rawRefreshToken, String userAgent, String ipAddress) {
        var rotation = refreshTokenService.rotate(rawRefreshToken, userAgent, ipAddress);

        User user = userRepository.findById(rotation.userId())
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        if (user.getAccountStatus() != AccountStatus.ACTIVE) {
            throw mapStatusToException(user.getAccountStatus());
        }

        String newAccessToken = tokenService.generateAccessToken(user);
        return new AuthResult(user.getPublicId(), user.getRole().name(),
                newAccessToken, rotation.newRawToken());
    }

    // ── logout / session revoke ──────────────────────────────────────────

    @Transactional
    public void logout(String publicId, String rawRefreshToken) {
        Long userId = resolveUserId(publicId);
        refreshTokenService.revokeCurrent(rawRefreshToken, userId, RevokeReason.LOGOUT);
    }

    @Transactional
    public void revokeAllSessions(String publicId, RevokeReason reason) {
        Long userId = resolveUserId(publicId);
        refreshTokenService.revokeAll(userId, reason);
        tokenInvalidationService.invalidateTokensIssuedBefore(
                publicId, Instant.now(), jwtProperties.getAccessTokenExpiry() / 1000
        );
    }

    // ── change password ──────────────────────────────────────────────────

    @Transactional
    public void changePassword(String publicId, String oldPassword, String newPassword) {
        User user = userRepository.findByPublicId(publicId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
            throw new AppException(ErrorCode.INVALID_CREDENTIALS);
        }

        user.changePassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        revokeAllSessions(publicId, RevokeReason.PASSWORD_CHANGED);
    }


    // ── forgot password ──────────────────────────────────────────────────

    @Transactional
    public void forgotPassword(String email, String userAgent, String ipAddress) {
        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isEmpty()) {
            // Không throw lỗi — tránh lộ "email này có tồn tại hay không"
            // (email enumeration). Luôn trả về thành công dù email không tồn tại.
            log.info("Forgot password requested for non-existent email");
            return;
        }

        User user = userOpt.get();

        // chỉ cho reset nếu account đang ACTIVE — tránh lộ trạng thái BANNED/SUSPENDED
        // qua flow forgot password (giữ nguyên nguyên tắc đã áp dụng ở login())
        if (user.getAccountStatus() != AccountStatus.ACTIVE) {
            log.info("Forgot password requested for non-active account: userId={}", user.getId());
            return;
        }

        String resetToken = passwordResetService.issue(user.getId());

        eventPublisher.publish(RabbitMQConstant.ROUTING_KEY_PASSWORD_RESET_REQUESTED,
                new PasswordResetRequestedEvent(user.getId(), user.getFullName(), user.getEmail(), resetToken, Instant.now(), userAgent, ipAddress));
    }

// ── reset password ───────────────────────────────────────────────────

    @Transactional
    public void resetPassword(String resetToken, String newPassword) {
        Long userId = passwordResetService.consume(resetToken);

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        user.changePassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        // reset password thành công — revoke toàn bộ session cũ,
        // giống hệt logic changePassword() (ai đó có thể đã chiếm quyền truy cập)
        revokeAllSessions(user.getPublicId(), RevokeReason.PASSWORD_CHANGED);
    }

    // ── private ───────────────────────────────────────────────────────────

    private AuthResult issueAuthResult(User user, String userAgent, String ipAddress) {
        String accessToken = tokenService.generateAccessToken(user);
        String refreshToken = refreshTokenService.issue(user.getId(), userAgent, ipAddress);
        return new AuthResult(user.getPublicId(), user.getRole().name(), accessToken, refreshToken);
    }

    private Long resolveUserId(String publicId) {
        return userRepository.findByPublicId(publicId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND))
                .getId();
    }

    private AppException mapStatusToException(AccountStatus status) {
        return switch (status) {
            case PENDING_VERIFICATION -> new AppException(ErrorCode.EMAIL_NOT_VERIFIED);
            case SUSPENDED -> new AppException(ErrorCode.ACCOUNT_SUSPENDED);
            case BANNED -> new AppException(ErrorCode.ACCOUNT_BANNED);
            case DEACTIVATED -> new AppException(ErrorCode.ACCOUNT_DEACTIVATED);
            case LOCKED -> new AppException(ErrorCode.ACCOUNT_LOCKED);
            default -> new AppException(ErrorCode.UNAUTHORIZED);
        };
    }
}