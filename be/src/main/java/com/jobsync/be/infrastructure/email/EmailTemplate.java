package com.jobsync.be.infrastructure.email;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum EmailTemplate {

    EMAIL_VERIFICATION("email-verification", "Xác thực tài khoản JobSync"),
    PASSWORD_RESET("password-reset", "Yêu cầu đặt lại mật khẩu"),
    APPLICATION_RECEIVED("application-received", "Bạn có ứng viên mới"),
    APPLICATION_STATUS_CHANGED("application-status-changed", "Cập nhật trạng thái ứng tuyển"),
    JOB_ALERT("job-alert", "Việc làm mới phù hợp với bạn"),
    ACCOUNT_SUSPENDED("account-suspended", "Tài khoản của bạn đã bị tạm khóa"),
    NEWSLETTER("newsletter", "Bản tin JobSync");

    private final String templateName;   // khớp tên file .html trong template/
    private final String defaultSubject;
}