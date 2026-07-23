package com.jobsync.be.infrastructure.storage.monitor;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.jobsync.be.infrastructure.email.EmailMessage;
import com.jobsync.be.infrastructure.email.EmailService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.util.Map;

@Slf4j
@Component
@RequiredArgsConstructor
public class CloudinaryQuotaMonitor {

    private final Cloudinary cloudinary;
    private final EmailService emailService;

    @Scheduled(cron = "0 0 * * * *") // check mỗi giờ
    public void checkQuota() {
        try {
            Map<?, ?> usage = cloudinary.api().usage(ObjectUtils.emptyMap());
            Map<?, ?> credits = (Map<?, ?>) usage.get("credits");
            double used = ((Number) credits.get("usage")).doubleValue();
            double limit = ((Number) credits.get("limit")).doubleValue();
            double percent = (used / limit) * 100;

            if (percent >= 80) {
                log.warn("Cloudinary credit đã dùng {}% ({}/{}) — cần nâng cấp gói trước khi bị suspend tài khoản",
                        String.format("%.1f", percent), used, limit);
                // TODO: gửi cảnh báo qua email cho chính bạn (dùng lại EmailSender đã có!)
                emailService.send(
                        EmailMessage.builder()
                                .to("viet11446@example.com")
                                .subject("Cloudinary Credit Alert")
                                .htmlContent("<p>Cloudinary credit đã dùng " + String.format("%.1f", percent) + "%.</p>")
                                .build()
                );
            }
        } catch (Exception e) {
            log.error("Không kiểm tra được Cloudinary usage", e);
        }
    }
}