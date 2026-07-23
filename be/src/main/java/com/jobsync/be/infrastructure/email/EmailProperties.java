package com.jobsync.be.infrastructure.email;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

@Getter
@Setter
@ConfigurationProperties(prefix = "email")
public class EmailProperties {

    private String provider;
    private String fromAddress;
    private String fromName;
    private long defaultExpiryMinutes;

    private Smtp smtp = new Smtp();
    private Brevo brevo = new Brevo();

    @Getter
    @Setter
    public static class Smtp {
        private String host;
        private int port;
        private String username;
        private String password;
        private boolean auth;
        private boolean starttls;
    }

    @Getter
    @Setter
    public static class Brevo {
        private String apiKey;
        private String apiUrl;
    }
}