package com.jobsync.be.infrastructure.storage.object;

import com.jobsync.be.infrastructure.storage.StorageObject;
import lombok.Getter;
import lombok.experimental.SuperBuilder;

@Getter
@SuperBuilder
public class CloudinaryStorageObject extends StorageObject {

    private String publicId;
    private String assetId;
    private String format;
    private String resourceType;
    private String version;
    private Integer width;
    private Integer height;
    private String signature;
    private String etag;

    @Override
    public String getStorageRef() {
        return publicId;
    }

    public String getThumbnailUrl(int width, int height) {
        String baseUrl = publicUrl.substring(0, publicUrl.lastIndexOf("/upload/") + 8);
        String transformation = String.format("w_%d,h_%d,c_fill,g_face,q_auto,f_auto", width, height);
        return baseUrl + transformation + "/" + publicId + "." + format;
    }
}