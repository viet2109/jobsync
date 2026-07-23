package com.jobsync.be.infrastructure.storage;

import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;

public interface StorageService {
    StorageObject upload(MultipartFile file, StorageFolder folder, Long ownerId);

    StorageObject upload(InputStream inputStream, String fileName,
                         String contentType, long size,
                         StorageFolder folder, Long ownerId);

    String generatePresignedUrl(String storageRef, int expiryMinutes);

    void delete(String storageRef);

    boolean exists(String storageRef);

    StorageObject copy(String sourceRef, StorageFolder targetFolder, Long ownerId);

    StorageProvider getProvider();
}
