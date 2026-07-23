package com.jobsync.be.infrastructure.storage.util;

import com.github.f4b6a3.ulid.UlidCreator;
import com.jobsync.be.infrastructure.storage.StorageFolder;

import java.time.LocalDate;

public class StoragePathUtil {

    // S3/MinIO: "cv/2024/06/ownerId_ULID_filename.pdf"
    public static String buildObjectKey(StorageFolder folder, Long ownerId, String fileName) {
        LocalDate now = LocalDate.now();
        String ulid = UlidCreator.getUlid().toString();  // 01ARZ3NDEKTSV4RRFFQ69G5FAV
        return String.format("%s/%d/%02d/%d_%s_%s",
                folder.getPath(), now.getYear(), now.getMonthValue(),
                ownerId, ulid, sanitize(fileName)
        );
    }

    // Cloudinary: "jobsync/cv/ownerId_ULID_filename"
    public static String buildPublicId(StorageFolder folder, Long ownerId, String fileName) {
        String ulid = UlidCreator.getUlid().toString();
        String nameWithoutExt = removeExtension(sanitize(fileName));
        return String.format("jobsync/%s/%d_%s_%s",
                folder.getPath(), ownerId, ulid, nameWithoutExt
        );
    }

    private static String sanitize(String fileName) {
        String name = fileName.replaceAll("[^a-zA-Z0-9._-]", "_").toLowerCase();
        return name.length() > 50 ? name.substring(0, 50) : name;
    }

    private static String removeExtension(String fileName) {
        int dot = fileName.lastIndexOf(".");
        return dot > 0 ? fileName.substring(0, dot) : fileName;
    }
}
