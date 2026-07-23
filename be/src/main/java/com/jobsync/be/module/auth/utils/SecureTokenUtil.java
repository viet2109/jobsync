package com.jobsync.be.module.auth.utils;

import org.apache.commons.codec.digest.DigestUtils;

import java.security.SecureRandom;
import java.util.Base64;

public class SecureTokenUtil {

    private static final SecureRandom secureRandom = new SecureRandom();

    public static String generateRandomToken() {
        byte[] bytes = new byte[32];
        secureRandom.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    public static String hashToken(String rawToken) {
        return DigestUtils.sha256Hex(rawToken);
    }

}
