package com.jobsync.be.module.auth.controller;

import com.jobsync.be.infrastructure.email.EmailMessage;
import com.jobsync.be.infrastructure.email.EmailService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/test")
@RequiredArgsConstructor
public class Test {

    private final EmailService emailService;

    @GetMapping
    public void test() {
        emailService.send(
                EmailMessage.builder()
                        .to("wearechampion21092003@gmail.com")
                        .htmlContent("<h1>Test Email</h1><p>This is a test email sent from the JobSync application.</p>")
                        .subject("Test Email from JobSync")
                        .build()
        );
    }
}
