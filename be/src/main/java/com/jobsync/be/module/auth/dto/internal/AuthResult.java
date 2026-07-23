// module/auth/dto/response/AuthResult.java — internal, không trả thẳng ra Controller
package com.jobsync.be.module.auth.dto.internal;

public record AuthResult(String userId, String role, String accessToken, String refreshToken) {}