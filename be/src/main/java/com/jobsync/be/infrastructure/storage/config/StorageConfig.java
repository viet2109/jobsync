package com.jobsync.be.infrastructure.storage.config;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.jobsync.be.infrastructure.storage.StorageProperties;
import com.jobsync.be.infrastructure.storage.StorageService;
import com.jobsync.be.infrastructure.storage.impl.CloudinaryStorageService;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
@EnableConfigurationProperties({StorageProperties.class})
public class StorageConfig {

    @Bean
    public StorageService storageService(StorageProperties properties) {
        return switch (properties.getProvider().toLowerCase()) {
            case "cloudinary" -> new CloudinaryStorageService(cloudinary(properties));
            default -> throw new IllegalArgumentException("Unsupported storage provider: " + properties.getProvider());
        };
    }

    @Bean
    @ConditionalOnProperty(name = "storage.provider", havingValue = "cloudinary")
    public Cloudinary cloudinary(StorageProperties properties) {
        StorageProperties.Cloudinary cloudinary = properties.getCloudinary();
        return new Cloudinary(
                ObjectUtils.asMap(
                        "cloud_name", cloudinary.getCloudName(),
                        "api_key", cloudinary.getApiKey(),
                        "api_secret", cloudinary.getApiSecret(),
                        "secure", true
                )

        );
    }
}
