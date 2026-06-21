package com.unicore.auth.service;

import com.unicore.auth.entity.OtpToken;
import com.unicore.auth.repository.OtpTokenRepository;
import com.unicore.exception.AuthException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class OtpService {

    private static final int OTP_LENGTH = 6;
    private static final int OTP_EXPIRY_MINUTES = 10;

    private final OtpTokenRepository otpTokenRepository;
    private final SecureRandom random = new SecureRandom();

    @Transactional
    public String generateOtp(String email, OtpToken.OtpType type) {
        // Invalidate any existing unused OTPs for this email + type
        otpTokenRepository.invalidateAllForEmailAndType(email, type);

        String otp = String.format("%0" + OTP_LENGTH + "d", random.nextInt((int) Math.pow(10, OTP_LENGTH)));

        OtpToken token = OtpToken.builder()
                .email(email)
                .otp(otp)
                .type(type)
                .expiresAt(LocalDateTime.now().plusMinutes(OTP_EXPIRY_MINUTES))
                .build();
        otpTokenRepository.save(token);
        return otp;
    }

    @Transactional
    public void validateOtp(String email, String otp, OtpToken.OtpType type) {
        OtpToken token = otpTokenRepository
                .findTopByEmailAndTypeAndUsedFalseOrderByCreatedAtDesc(email, type)
                .orElseThrow(() -> new AuthException("No active OTP found. Please request a new one."));

        if (token.isExpired()) {
            throw new AuthException("OTP has expired. Please request a new one.");
        }
        if (!token.getOtp().equals(otp)) {
            throw new AuthException("Invalid OTP. Please check and try again.");
        }

        token.setUsed(true);
        otpTokenRepository.save(token);
    }
}
