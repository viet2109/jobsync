// module/auth/dto/response/AuthResponse.java — DTO trả ra client, KHÔNG có refreshToken
package com.jobsync.be.module.auth.dto.response;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class AuthResponse {
    private String userId;
    private String role;
    private String accessToken;
    private long expiresIn;     // giây
}