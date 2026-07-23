package com.jobsync.be.common.exception;

import com.jobsync.be.common.response.ErrorResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.ConstraintViolationException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.util.List;

@Slf4j
@Order(Ordered.HIGHEST_PRECEDENCE)
@RestControllerAdvice
public class GlobalExceptionHandler {

    // ========================= VALIDATION =========================

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleMethodArgumentNotValid(
            MethodArgumentNotValidException ex, HttpServletRequest request) {

        List<ErrorResponse.Detail> details = ex.getBindingResult().getFieldErrors().stream()
                .map(this::toDetail)
                .toList();

        log.warn("Validation failed at [{}]: {}", request.getRequestURI(), details);

        return buildValidationError(details, request);
    }

    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ErrorResponse> handleConstraintViolation(
            ConstraintViolationException ex, HttpServletRequest request) {

        List<ErrorResponse.Detail> details = ex.getConstraintViolations().stream()
                .map(v -> ErrorResponse.Detail.builder()
                        .field(v.getPropertyPath().toString())
                        .message(v.getMessage())
                        .rejectedValue(v.getInvalidValue())
                        .build())
                .toList();

        log.warn("Constraint violation at [{}]: {}", request.getRequestURI(), details);

        return buildValidationError(details, request);
    }

    // ========================= BUSINESS / RUNTIME =========================

    @ExceptionHandler(AppException.class)
    public ResponseEntity<ErrorResponse> handleAppException(AppException ex, HttpServletRequest request) {
        ErrorCode errorCode = ex.getErrorCode();
        log.warn("AppException [{}] at [{}]: {}", errorCode.getCode(), request.getRequestURI(), ex.getMessage());
        return buildError(errorCode, request);
    }


    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ErrorResponse> handleUnreadableBody(
            HttpMessageNotReadableException ex, HttpServletRequest request) {
        log.warn("Malformed JSON at [{}]: {}", request.getRequestURI(), ex.getMessage());
        return buildError(ErrorCode.MALFORMED_JSON, request);
    }

    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    public ResponseEntity<ErrorResponse> handleMethodNotAllowed(
            HttpRequestMethodNotSupportedException ex, HttpServletRequest request) {
        log.warn("Method not allowed at [{}]: {}", request.getRequestURI(), ex.getMessage());
        return buildError(ErrorCode.METHOD_NOT_ALLOWED, request);
    }

    @ExceptionHandler(NoResourceFoundException.class)
    public ResponseEntity<ErrorResponse> handleNoResourceFound(
            NoResourceFoundException ex, HttpServletRequest request) {
        log.warn("Resource not found at [{}]: {}", request.getRequestURI(), ex.getMessage());
        return buildError(ErrorCode.ENDPOINT_NOT_FOUND, "Not found for endpoint: " + request.getRequestURI(), request);
    }

//    @ExceptionHandler(Exception.class)
//    public ResponseEntity<ErrorResponse> handleUnhandledException(
//            Exception ex, HttpServletRequest request) {
//        log.error("Unhandled exception at [{}]", request.getRequestURI(), ex);
//        return buildError(ErrorCode.INTERNAL_SERVER_ERROR, request);
//    }

    // ========================= Helpers =========================

    private ErrorResponse.Detail toDetail(FieldError fe) {
        return ErrorResponse.Detail.builder()
                .field(fe.getField())
                .message(fe.getDefaultMessage())
                .rejectedValue(fe.getRejectedValue())
                .build();
    }

    private ResponseEntity<ErrorResponse> buildValidationError(
            List<ErrorResponse.Detail> details, HttpServletRequest request) {
        ErrorCode errorCode = ErrorCode.VALIDATION_FAILED;
        ErrorResponse body = ErrorResponse.builder()
                .status(errorCode.getHttpStatus().value())
                .errorCode(errorCode.getCode())
                .message(errorCode.getMessage())
                .errors(details)
                .path(request.getRequestURI())
                .build();
        return ResponseEntity.status(errorCode.getHttpStatus()).body(body);
    }

    private ResponseEntity<ErrorResponse> buildError(
            ErrorCode errorCode, HttpServletRequest request) {
        return buildError(errorCode, errorCode.getMessage(), request);
    }

    private ResponseEntity<ErrorResponse> buildError(
            ErrorCode errorCode, String message, HttpServletRequest request) {
        ErrorResponse body = ErrorResponse.builder()
                .status(errorCode.getHttpStatus().value())
                .errorCode(errorCode.getCode())
                .message(message)
                .path(request.getRequestURI())
                .build();
        return ResponseEntity.status(errorCode.getHttpStatus()).body(body);
    }
}