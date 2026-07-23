package com.jobsync.be.common.exception;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

@Getter
@RequiredArgsConstructor
public enum ErrorCode {

    // ── Common ────────────────────────────────────────────────────────────
    VALIDATION_FAILED(4000, "Validation failed", HttpStatus.BAD_REQUEST),
    INVALID_REQUEST(4001, "Invalid request", HttpStatus.BAD_REQUEST),
    MISSING_PARAMETER(4002, "Missing required parameter", HttpStatus.BAD_REQUEST),
    INVALID_PARAMETER(4003, "Invalid parameter value", HttpStatus.BAD_REQUEST),
    ENDPOINT_NOT_FOUND(4004, "Endpoint not found", HttpStatus.NOT_FOUND),
    METHOD_NOT_ALLOWED(4005, "Method not allowed", HttpStatus.METHOD_NOT_ALLOWED),
    MALFORMED_JSON(4006, "Malformed JSON", HttpStatus.BAD_REQUEST),

    // ── Auth ──────────────────────────────────────────────────────────────
    UNAUTHORIZED(4010, "Authentication required", HttpStatus.UNAUTHORIZED),
    INVALID_CREDENTIALS(4011, "Email or password is incorrect", HttpStatus.UNAUTHORIZED),
    INVALID_TOKEN(4012, "Token is invalid or malformed", HttpStatus.UNAUTHORIZED),
    TOKEN_EXPIRED(4013, "Token has expired", HttpStatus.UNAUTHORIZED),
    REFRESH_TOKEN_INVALID(4014, "Refresh token is invalid or revoked", HttpStatus.UNAUTHORIZED),
    REFRESH_TOKEN_EXPIRED(4015, "Refresh token has expired", HttpStatus.UNAUTHORIZED),
    EMAIL_NOT_VERIFIED(4016, "Email address has not been verified", HttpStatus.UNAUTHORIZED),
    REFRESH_TOKEN_REUSE_DETECTED(4018, "Suspicious token reuse detected, please login again", HttpStatus.UNAUTHORIZED),
    ACCOUNT_SUSPENDED(4037, "Your account has been suspended", HttpStatus.FORBIDDEN),
    ACCOUNT_DEACTIVATED(4038, "Your account has been deactivated", HttpStatus.FORBIDDEN),
    ACCOUNT_LOCKED(4039, "Your account is temporarily locked", HttpStatus.FORBIDDEN),

    // ── Authorization ─────────────────────────────────────────────────────
    FORBIDDEN(4030, "You do not have permission", HttpStatus.FORBIDDEN),
    NOT_RESOURCE_OWNER(4031, "You do not own this resource", HttpStatus.FORBIDDEN),
    ROLE_NOT_ALLOWED(4032, "Your role is not allowed", HttpStatus.FORBIDDEN),
    ACCOUNT_BANNED(4033, "Your account has been banned", HttpStatus.FORBIDDEN),
    ACCOUNT_INACTIVE(4034, "Your account is inactive", HttpStatus.FORBIDDEN),
    COMPANY_NOT_VERIFIED(4035, "Company has not been verified", HttpStatus.FORBIDDEN),

    // ── User ──────────────────────────────────────────────────────────────
    USER_NOT_FOUND(4040, "User not found", HttpStatus.NOT_FOUND),
    EMAIL_ALREADY_EXISTS(4090, "Email is already registered", HttpStatus.CONFLICT),
    USER_PROFILE_NOT_FOUND(4041, "User profile not found", HttpStatus.NOT_FOUND),
    PASSWORD_RESET_TOKEN_INVALID(4042, "Password reset token is invalid", HttpStatus.BAD_REQUEST),
    PASSWORD_RESET_TOKEN_EXPIRED(4043, "Password reset token has expired", HttpStatus.BAD_REQUEST),

    // ── Candidate ─────────────────────────────────────────────────────────
    CANDIDATE_PROFILE_NOT_FOUND(4050, "Candidate profile not found", HttpStatus.NOT_FOUND),
    CANDIDATE_PROFILE_EXISTS(4091, "Candidate profile already exists", HttpStatus.CONFLICT),
    EDUCATION_NOT_FOUND(4051, "Education record not found", HttpStatus.NOT_FOUND),
    EXPERIENCE_NOT_FOUND(4052, "Experience record not found", HttpStatus.NOT_FOUND),
    CERTIFICATION_NOT_FOUND(4053, "Certification not found", HttpStatus.NOT_FOUND),
    PROJECT_NOT_FOUND(4054, "Project not found", HttpStatus.NOT_FOUND),

    // ── CV ────────────────────────────────────────────────────────────────
    CV_NOT_FOUND(4060, "CV not found", HttpStatus.NOT_FOUND),
    CV_PARSE_FAILED(4061, "CV parsing failed", HttpStatus.UNPROCESSABLE_CONTENT),
    CV_LIMIT_EXCEEDED(4062, "CV upload limit exceeded", HttpStatus.BAD_REQUEST),
    CV_NOT_PARSED(4063, "CV has not been parsed yet", HttpStatus.BAD_REQUEST),
    CV_DEFAULT_NOT_SET(4064, "No default CV set", HttpStatus.BAD_REQUEST),

    // ── Company ───────────────────────────────────────────────────────────
    COMPANY_NOT_FOUND(4070, "Company not found", HttpStatus.NOT_FOUND),
    COMPANY_ALREADY_EXISTS(4092, "Company already registered", HttpStatus.CONFLICT),
    COMPANY_SLUG_EXISTS(4093, "Company slug already taken", HttpStatus.CONFLICT),
    LOCATION_NOT_FOUND(4071, "Company location not found", HttpStatus.NOT_FOUND),

    // ── Job ───────────────────────────────────────────────────────────────
    JOB_NOT_FOUND(4080, "Job not found", HttpStatus.NOT_FOUND),
    JOB_NOT_ACTIVE(4081, "Job is not accepting applications", HttpStatus.BAD_REQUEST),
    JOB_EXPIRED(4082, "Job posting has expired", HttpStatus.BAD_REQUEST),
    JOB_SLUG_EXISTS(4094, "Job slug already taken", HttpStatus.CONFLICT),
    JOB_NOT_OWNED(4083, "Job does not belong to your company", HttpStatus.FORBIDDEN),
    JOB_ALREADY_CLOSED(4084, "Job is already closed", HttpStatus.BAD_REQUEST),

    // ── Application ───────────────────────────────────────────────────────
    APPLICATION_NOT_FOUND(4100, "Application not found", HttpStatus.NOT_FOUND),
    ALREADY_APPLIED(4095, "You have already applied to this job", HttpStatus.CONFLICT),
    APPLICATION_NOT_WITHDRAWABLE(4101, "Application cannot be withdrawn at this stage", HttpStatus.BAD_REQUEST),
    APPLICATION_NOT_OWNED(4102, "Application does not belong to you", HttpStatus.FORBIDDEN),
    INVALID_STATUS_TRANSITION(4103, "Invalid application status transition", HttpStatus.BAD_REQUEST),

    // ── Match Score ───────────────────────────────────────────────────────
    MATCH_SCORE_NOT_FOUND(4110, "Match score not found", HttpStatus.NOT_FOUND),
    MATCH_SCORE_NOT_READY(4111, "Match score is being calculated", HttpStatus.ACCEPTED),
    EMBEDDING_NOT_FOUND(4112, "Embedding not found", HttpStatus.NOT_FOUND),

    // ── Interview ─────────────────────────────────────────────────────────
    INTERVIEW_NOT_FOUND(4120, "Interview not found", HttpStatus.NOT_FOUND),
    INTERVIEW_ALREADY_EXISTS(4096, "Interview already scheduled", HttpStatus.CONFLICT),
    INTERVIEW_CANNOT_CANCEL(4121, "Interview cannot be cancelled", HttpStatus.BAD_REQUEST),
    INTERVIEW_TIME_CONFLICT(4122, "Interview time conflicts with existing schedule", HttpStatus.CONFLICT),

    // ── Notification ──────────────────────────────────────────────────────
    NOTIFICATION_NOT_FOUND(4130, "Notification not found", HttpStatus.NOT_FOUND),
    NOTIFICATION_NOT_OWNED(4131, "Notification does not belong to you", HttpStatus.FORBIDDEN),

    // ── Job Alert ─────────────────────────────────────────────────────────
    JOB_ALERT_NOT_FOUND(4140, "Job alert subscription not found", HttpStatus.NOT_FOUND),
    JOB_ALERT_LIMIT_EXCEEDED(4141, "Job alert subscription limit exceeded", HttpStatus.BAD_REQUEST),

    // ── Skill / Taxonomy ──────────────────────────────────────────────────
    SKILL_NOT_FOUND(4150, "Skill not found", HttpStatus.NOT_FOUND),
    SKILL_ALREADY_EXISTS(4097, "Skill already exists", HttpStatus.CONFLICT),
    INDUSTRY_NOT_FOUND(4151, "Industry not found", HttpStatus.NOT_FOUND),
    JOB_CATEGORY_NOT_FOUND(4152, "Job category not found", HttpStatus.NOT_FOUND),

    // ── Storage ───────────────────────────────────────────────────────────
    STORAGE_ERROR(5001, "Storage operation failed", HttpStatus.INTERNAL_SERVER_ERROR),
    FILE_EMPTY(5002, "File is empty", HttpStatus.BAD_REQUEST),
    FILE_TOO_LARGE(5003, "File size exceeds the allowed limit", HttpStatus.BAD_REQUEST),
    INVALID_FILE_TYPE(5004, "File type is not allowed", HttpStatus.BAD_REQUEST),
    FILE_NOT_FOUND(5005, "File not found in storage", HttpStatus.NOT_FOUND),
    STORAGE_COPY_FAILED(5006, "Failed to copy file", HttpStatus.INTERNAL_SERVER_ERROR),
    PRESIGNED_URL_FAILED(5007, "Failed to generate download URL", HttpStatus.INTERNAL_SERVER_ERROR),

    // ── External Service ──────────────────────────────────────────────────
    AI_SERVICE_UNAVAILABLE(5030, "AI service is currently unavailable", HttpStatus.SERVICE_UNAVAILABLE),
    AI_PARSE_FAILED(5031, "AI failed to parse document", HttpStatus.UNPROCESSABLE_CONTENT),
    AI_EMBEDDING_FAILED(5032, "AI failed to generate embedding", HttpStatus.INTERNAL_SERVER_ERROR),
    EMAIL_SEND_FAILED(5033, "Failed to send email", HttpStatus.INTERNAL_SERVER_ERROR),
    PUSH_NOTIFICATION_FAILED(5034, "Failed to send push notification", HttpStatus.INTERNAL_SERVER_ERROR),

    // ── Rate Limit ────────────────────────────────────────────────────────
    TOO_MANY_REQUESTS(4290, "Too many requests, please slow down", HttpStatus.TOO_MANY_REQUESTS),
    APPLY_RATE_LIMIT(4291, "Application submission rate limit exceeded", HttpStatus.TOO_MANY_REQUESTS),

    // ── Server ────────────────────────────────────────────────────────────
    INTERNAL_SERVER_ERROR(5000, "An unexpected error occurred", HttpStatus.INTERNAL_SERVER_ERROR);

    // ── fields ────────────────────────────────────────────────────────────

    private final int code;
    private final String message;
    private final HttpStatus httpStatus;
}