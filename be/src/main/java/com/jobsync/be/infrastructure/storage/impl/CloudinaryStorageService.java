package com.jobsync.be.infrastructure.storage.impl;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.jobsync.be.common.exception.ErrorCode;
import com.jobsync.be.infrastructure.storage.StorageFolder;
import com.jobsync.be.infrastructure.storage.util.StoragePathUtil;
import com.jobsync.be.infrastructure.storage.StorageProvider;
import com.jobsync.be.infrastructure.storage.StorageService;
import com.jobsync.be.infrastructure.storage.exception.StorageException;
import com.jobsync.be.infrastructure.storage.object.CloudinaryStorageObject;
import com.jobsync.be.infrastructure.storage.StorageObject;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;
import java.time.Instant;
import java.util.List;
import java.util.Map;

@Slf4j
@RequiredArgsConstructor
public class CloudinaryStorageService implements StorageService {

    private final Cloudinary cloudinary;

    @Override
    public StorageObject upload(MultipartFile file, StorageFolder folder, Long ownerId) {
        validateFile(file, folder);
        try {
            return upload(
                    file.getInputStream(),
                    file.getOriginalFilename(),
                    file.getContentType(),
                    file.getSize(),
                    folder,
                    ownerId
            );
        } catch (StorageException e) {
            throw e;
        } catch (Exception e) {
            throw new StorageException("Cloudinary upload failed", e);
        }
    }

    @Override
    public StorageObject upload(InputStream inputStream, String fileName,
                                String contentType, long size,
                                StorageFolder folder, Long ownerId) {

        String publicId = StoragePathUtil.buildPublicId(folder, ownerId, fileName);
        String resourceType = resolveResourceType(contentType);

        try {
            Map<?, ?> result = cloudinary.uploader().upload(
                    inputStream.readAllBytes(),
                    ObjectUtils.asMap(
                            "public_id", publicId,
                            "resource_type", resourceType,
                            "folder", folder.getPath(),    // group trong Cloudinary dashboard
                            "overwrite", false,
                            "unique_filename", false,
                            // chỉ optimize image, không áp dụng cho PDF (raw)
                            "quality", resourceType.equals("image") ? "auto" : null,
                            "fetch_format", resourceType.equals("image") ? "auto" : null
                    )
            );

            log.info("Uploaded to Cloudinary: publicId={}, resourceType={}", publicId, resourceType);

            return CloudinaryStorageObject.builder()
                    .originalFileName(fileName)
                    .contentType(contentType)
                    .fileSize(size)
                    .provider(StorageProvider.CLOUDINARY)
                    .publicId((String) result.get("public_id"))
                    .assetId((String) result.get("asset_id"))
                    .format((String) result.get("format"))
                    .resourceType((String) result.get("resource_type"))
                    .version(String.valueOf(result.get("version")))
                    .width((Integer) result.get("width"))
                    .height((Integer) result.get("height"))
                    .signature((String) result.get("signature"))
                    .etag((String) result.get("etag"))
                    // public_url: Cloudinary trả về "secure_url"
                    .publicUrl(folder.isPublic() ? (String) result.get("secure_url") : null)
                    .build();

        } catch (Exception e) {
            log.error("Cloudinary upload failed: publicId={}", publicId);
            throw new StorageException("Upload to Cloudinary failed", e);
        }
    }

    /**
     * Cloudinary KHÔNG dùng presigned URL như S3
     * PDF (raw) → trả về secure_url trực tiếp nếu folder public
     * → dùng Cloudinary signed URL nếu private
     */
    @Override
    public String generatePresignedUrl(String storageRef, int expiryMinutes) {
        try {
            long expireAt = Instant.now().plusSeconds(expiryMinutes * 60L).toEpochMilli();
            Map<String, Object> options = ObjectUtils.asMap(
                    "resource_type", "raw",      // PDF
                    "type", "authenticated",
                    "expires_at", expireAt
            );

            return cloudinary.privateDownload(storageRef, "pdf", options);

        } catch (Exception e) {
            throw new StorageException("Cannot generate Cloudinary signed URL", e);
        }
    }

    @Override
    public void delete(String storageRef) {
        try {
            cloudinary.uploader().destroy(
                    storageRef,
                    ObjectUtils.asMap("resource_type", "raw")
            );
            log.info("Deleted from Cloudinary: publicId={}", storageRef);
        } catch (Exception e) {
            throw new StorageException("Cloudinary delete failed", e);
        }
    }

    @Override
    public boolean exists(String storageRef) {
        try {
            Map<?, ?> result = cloudinary.api().resource(
                    storageRef,
                    ObjectUtils.asMap("resource_type", "raw")
            );
            return result != null;
        } catch (Exception e) {
            return false;
        }
    }

    @Override
    public StorageObject copy(String sourceRef, StorageFolder targetFolder, Long ownerId) {
        try {
            String targetPublicId = StoragePathUtil.buildPublicId(
                    targetFolder, ownerId, extractFileName(sourceRef)
            );
            Map<?, ?> result = cloudinary.uploader().rename(
                    sourceRef, targetPublicId,
                    ObjectUtils.asMap("resource_type", "raw", "overwrite", false)
            );
            return CloudinaryStorageObject.builder()
                    .publicId((String) result.get("public_id"))
                    .provider(StorageProvider.CLOUDINARY)
                    .publicUrl((String) result.get("secure_url"))
                    .build();
        } catch (Exception e) {
            throw new StorageException("Cloudinary copy failed", e);
        }
    }

    @Override
    public StorageProvider getProvider() {
        return StorageProvider.CLOUDINARY;
    }

    // ── private helpers ──────────────────────────────────────────────────

    private String resolveResourceType(String contentType) {
        if (contentType == null) return "raw";
        if (contentType.startsWith("image/")) return "image";
        if (contentType.startsWith("video/")) return "video";
        return "raw";   // PDF, docx, etc.
    }

    private void validateFile(MultipartFile file, StorageFolder folder) {
        if (file == null || file.isEmpty()) {
            throw new StorageException(ErrorCode.FILE_EMPTY);
        }
        if (file.getSize() > folder.getMaxSizeBytes()) {
            throw new StorageException(ErrorCode.FILE_TOO_LARGE);
        }
        boolean allowed = List.of(folder.getAllowedMimeTypes().split(","))
                .contains(file.getContentType());
        if (!allowed) {
            throw new StorageException(ErrorCode.INVALID_FILE_TYPE);
        }
    }

    private String extractFileName(String publicId) {
        return publicId.contains("/")
                ? publicId.substring(publicId.lastIndexOf("/") + 1)
                : publicId;
    }
}
