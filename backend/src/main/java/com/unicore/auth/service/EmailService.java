package com.unicore.auth.service;

import com.unicore.auth.entity.OtpToken;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String from;

    @Async
    public void sendOtpEmail(String to, String otp, OtpToken.OtpType type) {
        try {
            String subject = type == OtpToken.OtpType.EMAIL_VERIFICATION
                    ? "Unicore – Verify Your Email"
                    : "Unicore – Password Reset OTP";

            String body = buildEmailBody(otp, type);

            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            helper.setFrom(from, "Unicore Campus");
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(body, true);
            mailSender.send(message);
            log.info("OTP email sent to {}", to);
        } catch (MessagingException | java.io.UnsupportedEncodingException e) {
            log.error("Failed to send OTP email to {}: {}", to, e.getMessage());
        }
    }

    private String buildEmailBody(String otp, OtpToken.OtpType type) {
        String action = type == OtpToken.OtpType.EMAIL_VERIFICATION
                ? "verify your email address" : "reset your password";
        return """
                <div style="font-family:Inter,sans-serif;max-width:480px;margin:auto;padding:32px;background:#f8fafc;border-radius:12px">
                  <div style="text-align:center;margin-bottom:24px">
                    <h1 style="color:#1e1b4b;font-size:22px;margin:0">Unicore</h1>
                    <p style="color:#64748b;font-size:13px;margin:4px 0 0">Campus Management System</p>
                  </div>
                  <div style="background:#fff;border-radius:8px;padding:28px;border:1px solid #e2e8f0">
                    <p style="color:#334155;font-size:15px;margin:0 0 16px">
                      Use the following OTP to %s. This code expires in <strong>10 minutes</strong>.
                    </p>
                    <div style="text-align:center;margin:24px 0">
                      <span style="display:inline-block;font-size:36px;font-weight:700;letter-spacing:12px;
                                   color:#7c3aed;font-family:monospace;background:#f5f3ff;
                                   padding:16px 28px;border-radius:8px;border:1px solid #ddd6fe">
                        %s
                      </span>
                    </div>
                    <p style="color:#94a3b8;font-size:12px;margin:16px 0 0;text-align:center">
                      If you did not request this, please ignore this email.
                    </p>
                  </div>
                </div>
                """.formatted(action, otp);
    }
}
