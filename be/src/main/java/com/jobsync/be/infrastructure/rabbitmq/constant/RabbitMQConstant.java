package com.jobsync.be.infrastructure.rabbitmq.constant;

public final class RabbitMQConstant {
    private RabbitMQConstant() {
    }

    // ── exchange ──────────────────────────────────────────────────────────
    public static final String EXCHANGE = "jobsync.events";
    public static final String DLX = "jobsync.events.dlx";
    public static final String DLQ = "jobsync.events.dlq";

    // ── routing key (fact đã xảy ra) ─────────────────────────────────────
    public static final String ROUTING_KEY_APPLICATION_SUBMITTED = "application.submitted";
    public static final String ROUTING_KEY_JOB_CREATED = "job.created";
    public static final String ROUTING_KEY_ACCOUNT_STATUS_CHANGED = "account.status-changed";
    public static final String ROUTING_KEY_CV_UPLOADED = "cv.uploaded";
    public static final String ROUTING_KEY_USER_REGISTERED = "user.registered";

    // ── queue (action downstream, đặt tên theo consumer sẽ làm gì) ───────
    public static final String QUEUE_NOTIFICATION_APPLICATION_SUBMITTED = "notification.application-submitted";
    public static final String QUEUE_MATCHING_APPLICATION_SUBMITTED = "matching.application-submitted";
    public static final String QUEUE_SEARCH_JOB_CREATED = "search.job-created";
    public static final String QUEUE_AUTH_ACCOUNT_STATUS_CHANGED = "auth.account-status-changed";
    public static final String QUEUE_CV_PARSE_REQUESTED = "cv.parse-requested";
    public static final String QUEUE_NOTIFICATION_EMAIL_VERIFICATION_REQUESTED = "notification.email-verification-requested";

    public static final String ROUTING_KEY_PASSWORD_RESET_REQUESTED = "password-reset.requested";
    public static final String QUEUE_NOTIFICATION_PASSWORD_RESET_REQUESTED = "notification.password-reset-requested";
}