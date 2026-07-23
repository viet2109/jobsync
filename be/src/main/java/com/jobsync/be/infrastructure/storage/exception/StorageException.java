package com.jobsync.be.infrastructure.storage.exception;

import com.jobsync.be.common.exception.ErrorCode;
import org.springframework.http.HttpStatus;

public class StorageException extends RuntimeException {

    private final ErrorCode errorCode;
    private final HttpStatus httpStatus;

    // ── constructors ─────────────────────────────────────────────────────

    // dùng khi chỉ có message đơn giản (validate file size, mime type...)
    public StorageException(String message) {
        super(message);
        this.errorCode = ErrorCode.STORAGE_ERROR;
        this.httpStatus = HttpStatus.INTERNAL_SERVER_ERROR;
    }

    // dùng khi wrap exception từ SDK (MinIO, S3, Cloudinary throw)
    public StorageException(String message, Throwable cause) {
        super(message, cause);
        this.errorCode = ErrorCode.STORAGE_ERROR;
        this.httpStatus = HttpStatus.INTERNAL_SERVER_ERROR;
    }

    // dùng khi muốn gắn ErrorCode cụ thể (FILE_TOO_LARGE, INVALID_FILE_TYPE...)
    public StorageException(ErrorCode errorCode) {
        super(errorCode.getMessage());
        this.errorCode = errorCode;
        this.httpStatus = HttpStatus.BAD_REQUEST;
    }

    // dùng khi có ErrorCode + nguyên nhân gốc
    public StorageException(ErrorCode errorCode, Throwable cause) {
        super(errorCode.getMessage(), cause);
        this.errorCode = errorCode;
        this.httpStatus = HttpStatus.BAD_REQUEST;
    }

    // dùng khi cần custom httpStatus (ví dụ: 404 file not found, 403 no access)
    public StorageException(ErrorCode errorCode, HttpStatus httpStatus) {
        super(errorCode.getMessage());
        this.errorCode = errorCode;
        this.httpStatus = httpStatus;
    }

    public ErrorCode getErrorCode() {
        return errorCode;
    }

    public HttpStatus getHttpStatus() {
        return httpStatus;
    }
}
