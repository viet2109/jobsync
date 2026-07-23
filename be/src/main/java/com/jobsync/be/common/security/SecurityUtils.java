package com.jobsync.be.common.security;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;

import java.util.Objects;
import java.util.Optional;

public class SecurityUtils {

    private static Optional<JwtAuthenticationToken> getCurrentToken() {
        var auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || !(auth instanceof JwtAuthenticationToken jwtAuth)) {
            return Optional.empty();
        }
        return Optional.of(jwtAuth);
    }

    /**
     * publicId — nằm trong JWT (claim "sub")
     * Controller/Service dùng cái này để tra User.id (Long) khi cần
     */
    public static Optional<String> getCurrentUserId() {
        return getCurrentToken().map(JwtAuthenticationToken::getToken).map(Jwt::getSubject);
    }

    public static Optional<String> getCurrentUserRole() {
        return getCurrentToken().map(JwtAuthenticationToken::getToken).map(jwt -> jwt.getClaimAsString("role"));
    }

    public static boolean hasRole(String role) {
        return getCurrentToken()
                .map(JwtAuthenticationToken::getAuthorities)
                .map(authorities -> authorities.stream().anyMatch(a -> Objects.equals(a.getAuthority(), "ROLE_" + role)))
                .orElse(false);
    }

    private SecurityUtils() {
    }
}