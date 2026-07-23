package com.jobsync.be.infrastructure.email.config;

import com.jobsync.be.infrastructure.email.EmailProperties;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.client.RestClient;

@Configuration
@RequiredArgsConstructor
public class BrevoClientConfig {
    private final EmailProperties emailProperties;

    @Bean
    public RestClient brevoRestClient() {
        SimpleClientHttpRequestFactory requestFactory = new SimpleClientHttpRequestFactory();
        requestFactory.setConnectTimeout(3000);
        requestFactory.setReadTimeout(5000);
        return RestClient.builder()
                .baseUrl(emailProperties.getBrevo().getApiUrl())
                .requestFactory(requestFactory)
                .build();
    }
}
