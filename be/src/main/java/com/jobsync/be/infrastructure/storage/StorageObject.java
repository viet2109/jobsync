package com.jobsync.be.infrastructure.storage;

import lombok.Getter;
import lombok.experimental.SuperBuilder;
import org.springframework.util.StringUtils;

@Getter
@SuperBuilder
public abstract class StorageObject {
    protected String originalFileName;
    protected String contentType;
    protected long fileSize;
    protected String publicUrl;
    protected StorageProvider provider;

    public abstract String getStorageRef();

    public boolean hasPublicUrl() {
        return StringUtils.hasText(publicUrl);
    }
}
