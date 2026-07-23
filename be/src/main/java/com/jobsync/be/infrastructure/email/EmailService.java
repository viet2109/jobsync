package com.jobsync.be.infrastructure.email;

public interface EmailService {
    void send(EmailMessage emailMessage);
}
