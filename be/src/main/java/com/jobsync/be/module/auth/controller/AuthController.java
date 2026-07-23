package com.jobsync.be.module.auth.controller;

import com.jobsync.be.common.exception.AppException;
import com.jobsync.be.common.exception.ErrorCode;
import com.jobsync.be.common.response.ApiResponse;
import com.jobsync.be.common.security.JwtProperties;
import com.jobsync.be.common.security.SecurityUtils;
import com.jobsync.be.module.auth.dto.internal.AuthResult;
import com.jobsync.be.module.auth.dto.request.*;
import com.jobsync.be.module.auth.dto.response.AuthResponse;
import com.jobsync.be.module.auth.dto.response.RegisterResponse;
import com.jobsync.be.module.auth.enums.RevokeReason;
import com.jobsync.be.module.auth.service.AuthService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private static final String REFRESH_COOKIE_NAME = "refresh_token";
    private static final String REFRESH_COOKIE_PATH = "/api/v1/auth";

    private final AuthService authService;
    private final JwtProperties jwtProperties;

    @PostMapping("/register")
    public ApiResponse<RegisterResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ApiResponse.created(authService.register(request));
    }

    @PostMapping("/verify-email")
    public ApiResponse<Void> verifyEmail(@RequestParam String token) {
        authService.verifyEmail(token);
        return ApiResponse.noContent();
    }

    @PostMapping("/login")
    public ApiResponse<AuthResponse> login(@Valid @RequestBody LoginRequest request,
                                           HttpServletRequest httpRequest,
                                           HttpServletResponse httpResponse) {
        AuthResult result = authService.login(
                request.getEmail(), request.getPassword(),
                httpRequest.getHeader("User-Agent"), getClientIp(httpRequest)
        );
        setRefreshTokenCookie(httpResponse, result.refreshToken());
        return ApiResponse.ok(toResponse(result));
    }


    @PostMapping("/refresh")
    public ApiResponse<AuthResponse> refresh(@CookieValue(REFRESH_COOKIE_NAME) String refreshToken,
                                             HttpServletRequest httpRequest,
                                             HttpServletResponse httpResponse) {
        AuthResult result = authService.refresh(
                refreshToken, httpRequest.getHeader("User-Agent"), getClientIp(httpRequest)
        );
        setRefreshTokenCookie(httpResponse, result.refreshToken());   // token mới sau rotation
        return ApiResponse.ok(toResponse(result));
    }

    @PostMapping("/logout")
    public ApiResponse<Void> logout(@CookieValue(name = REFRESH_COOKIE_NAME, required = false) String refreshToken,
                                    HttpServletResponse httpResponse) {
        String publicId = SecurityUtils.getCurrentUserId().orElseThrow(() -> new AppException(ErrorCode.UNAUTHORIZED));
        authService.logout(publicId, refreshToken);
        clearRefreshTokenCookie(httpResponse);
        return ApiResponse.noContent();
    }

    @PostMapping("/logout-all")
    public ApiResponse<Void> logoutAll(HttpServletResponse httpResponse) {
        String publicId = SecurityUtils.getCurrentUserId().orElseThrow(() -> new AppException(ErrorCode.UNAUTHORIZED));
        authService.revokeAllSessions(publicId, RevokeReason.LOGOUT);
        clearRefreshTokenCookie(httpResponse);
        return ApiResponse.noContent();
    }

    @PostMapping("/forgot-password")
    public ApiResponse<Void> forgotPassword(@Valid @RequestBody ForgotPasswordRequest request,
                                            HttpServletRequest httpRequest) {

        authService.forgotPassword(request.getEmail(), httpRequest.getHeader("User-Agent"), getClientIp(httpRequest));
        // luôn trả OK bất kể email có tồn tại hay không — tránh email enumeration
        return ApiResponse.noContent();
    }

    @PostMapping("/reset-password")
    public ApiResponse<Void> resetPassword(@Valid @RequestBody ResetPasswordRequest request) {
        authService.resetPassword(request.getToken(), request.getNewPassword());
        return ApiResponse.noContent();
    }

    @PostMapping("/change-password")
    public ApiResponse<Void> changePassword(@Valid @RequestBody ChangePasswordRequest request) {
        String publicId = SecurityUtils.getCurrentUserId().orElseThrow(() -> new AppException(ErrorCode.UNAUTHORIZED));
        authService.changePassword(publicId, request.getOldPassword(), request.getNewPassword());
        return ApiResponse.noContent();
    }

    // ── private helpers ───────────────────────────────────────────────────

    private AuthResponse toResponse(AuthResult result) {
        return AuthResponse.builder()
                .userId(result.userId())
                .role(result.role())
                .accessToken(result.accessToken())
                .expiresIn(jwtProperties.getAccessTokenExpiry())  // in ms
                .build();
    }

    private void setRefreshTokenCookie(HttpServletResponse response, String token) {
        Cookie cookie = new Cookie(REFRESH_COOKIE_NAME, token);
        cookie.setHttpOnly(true);
        cookie.setSecure(true);            // bật false khi test local qua HTTP (không HTTPS)
        cookie.setPath(REFRESH_COOKIE_PATH);
        cookie.setMaxAge((int) (jwtProperties.getRefreshTokenExpiry() / 1000)); // convert ms → s
        cookie.setAttribute("SameSite", "Strict");
        response.addCookie(cookie);
    }

    private void clearRefreshTokenCookie(HttpServletResponse response) {
        Cookie cookie = new Cookie(REFRESH_COOKIE_NAME, "");
        cookie.setHttpOnly(true);
        cookie.setSecure(true);
        cookie.setPath(REFRESH_COOKIE_PATH);
        cookie.setMaxAge(0);
        response.addCookie(cookie);
    }

    private String getClientIp(HttpServletRequest request) {
        String forwarded = request.getHeader("X-Forwarded-For");
        return forwarded != null ? forwarded.split(",")[0].trim() : request.getRemoteAddr();
    }
}