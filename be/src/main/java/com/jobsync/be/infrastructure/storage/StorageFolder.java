package com.jobsync.be.infrastructure.storage;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum StorageFolder {

    CV("cv", false, 20 * 1024 * 1024L, "application/pdf"),
    AVATAR("avatar", true, 5 * 1024 * 1024L, "image/jpeg,image/png,image/webp"),
    COMPANY_LOGO("logo", true, 5 * 1024 * 1024L, "image/jpeg,image/png,image/webp"),
    COVER_IMAGE("cover", true, 10 * 1024 * 1024L, "image/jpeg,image/png,image/webp");

    private final String path;
    private final boolean isPublic;
    private final long maxSizeBytes;
    private final String allowedMimeTypes;
}
