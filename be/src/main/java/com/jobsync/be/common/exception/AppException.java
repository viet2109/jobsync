package com.jobsync.be.common.exception;

import lombok.Getter;

import java.io.Serial;

@Getter
public class AppException extends RuntimeException {

    @Serial
    private static final long serialVersionUID = 1L;

    private final ErrorCode errorCode;

    // dùng phổ biến nhất — throw new AppException(ErrorCode.USER_NOT_FOUND)
    public AppException(ErrorCode errorCode) {
        super(errorCode.getMessage());
        this.errorCode = errorCode;
    }

    // khi muốn override message (ví dụ: thêm context cụ thể)
    public AppException(ErrorCode errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    // khi wrap exception từ tầng dưới lên
    public AppException(ErrorCode errorCode, Throwable cause) {
        super(errorCode.getMessage(), cause);
        this.errorCode = errorCode;
    }

    // khi wrap + override message
    public AppException(ErrorCode errorCode, String message, Throwable cause) {
        super(message, cause);
        this.errorCode = errorCode;
    }
}
