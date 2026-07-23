package com.jobsync.be.infrastructure.email;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class EmailMessage {
    private String to;
    private String subject;
    private String htmlContent;
    @Builder.Default
    private List<String> cc = List.of();
    @Builder.Default
    private List<String> bcc = List.of();
}