package com.jobsync.be.module.moderation.event;

import com.jobsync.be.module.user.enums.AccountStatus;

public record AccountStatusChangedEvent(
        String publicId,
        AccountStatus newStatus
) {
}