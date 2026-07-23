package com.jobsync.be.common.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Builder;
import lombok.Getter;

import java.time.Instant;
import java.util.List;

@Getter
@Builder
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ErrorResponse {

    @Builder.Default
    private final boolean success = false;

    private final int status;

    private final int errorCode;

    private final String message;

    private final List<Detail> errors;

    @Builder.Default
    private final Instant timestamp = Instant.now();

    private final String path;

    @Getter
    @Builder
    @JsonInclude(JsonInclude.Include.NON_NULL)
    public static class Detail {
        private final String field;
        private final String message;
        private final Object rejectedValue;
    }
}