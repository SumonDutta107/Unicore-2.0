package com.unicore.auth.service;

import com.unicore.auth.dto.*;
import com.unicore.auth.entity.OtpToken;
import com.unicore.auth.entity.RefreshToken;
import com.unicore.auth.entity.User;
import com.unicore.auth.repository.RefreshTokenRepository;
import com.unicore.auth.repository.UserRepository;
import com.unicore.exception.AuthException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.LockedException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.util.WebUtils;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthService {

    private static final String REFRESH_COOKIE = "refresh_token";
    private static final int MAX_FAILED_ATTEMPTS = 5;

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final OtpService otpService;
    private final EmailService emailService;

    @Value("${jwt.refresh-token-expiry}")
    private long refreshTokenExpiry;

    @Transactional
    public void register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new AuthException("An account with this email already exists.");
        }

        User user = User.builder()
                .email(request.getEmail().toLowerCase().trim())
                .password(passwordEncoder.encode(request.getPassword()))
                .firstName(request.getFirstName().trim())
                .lastName(request.getLastName().trim())
                .role(User.Role.STUDENT)
                .enabled(false)
                .build();
        userRepository.save(user);

        String otp = otpService.generateOtp(user.getEmail(), OtpToken.OtpType.EMAIL_VERIFICATION);
        emailService.sendOtpEmail(user.getEmail(), otp, OtpToken.OtpType.EMAIL_VERIFICATION);
    }

    @Transactional
    public void verifyEmail(VerifyOtpRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new AuthException("Account not found."));

        if (user.isEnabled()) {
            throw new AuthException("Email is already verified.");
        }

        otpService.validateOtp(request.getEmail(), request.getOtp(), OtpToken.OtpType.EMAIL_VERIFICATION);

        user.setEnabled(true);
        userRepository.save(user);
    }

    @Transactional
    public void resendVerificationOtp(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new AuthException("Account not found."));

        if (user.isEnabled()) {
            throw new AuthException("Email is already verified.");
        }

        String otp = otpService.generateOtp(email, OtpToken.OtpType.EMAIL_VERIFICATION);
        emailService.sendOtpEmail(email, otp, OtpToken.OtpType.EMAIL_VERIFICATION);
    }

    @Transactional
    public AuthResponse login(LoginRequest request, HttpServletResponse response) {
        User user = userRepository.findByEmail(request.getEmail().toLowerCase().trim())
                .orElseThrow(() -> new BadCredentialsException("Invalid email or password."));

        if (!user.isAccountNonLocked()) {
            throw new LockedException("Account locked");
        }

        if (!user.isEnabled()) {
            throw new DisabledException("Account not verified");
        }

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            handleFailedAttempt(user);
            throw new BadCredentialsException("Invalid email or password.");
        }

        // Reset failed attempts on successful login
        user.setFailedAttempts(0);
        user.setLockTime(null);
        userRepository.save(user);

        String accessToken = jwtService.generateAccessToken(user);
        String refreshToken = createRefreshToken(user);
        setRefreshCookie(response, refreshToken);

        return AuthResponse.builder()
                .accessToken(accessToken)
                .user(UserDto.from(user))
                .build();
    }

    @Transactional
    public AuthResponse refresh(HttpServletRequest request, HttpServletResponse response) {
        String token = extractRefreshCookie(request);
        if (token == null) {
            throw new AuthException("No refresh token found.");
        }

        RefreshToken refreshToken = refreshTokenRepository.findByToken(token)
                .orElseThrow(() -> new AuthException("Invalid refresh token."));

        if (refreshToken.isRevoked() || refreshToken.isExpired()) {
            clearRefreshCookie(response);
            throw new AuthException("Refresh token expired or revoked. Please log in again.");
        }

        User user = refreshToken.getUser();

        // Rotate refresh token
        refreshToken.setRevoked(true);
        refreshTokenRepository.save(refreshToken);

        String newRefreshToken = createRefreshToken(user);
        setRefreshCookie(response, newRefreshToken);

        String newAccessToken = jwtService.generateAccessToken(user);
        return AuthResponse.builder()
                .accessToken(newAccessToken)
                .user(UserDto.from(user))
                .build();
    }

    @Transactional
    public void logout(HttpServletRequest request, HttpServletResponse response) {
        String token = extractRefreshCookie(request);
        if (token != null) {
            refreshTokenRepository.findByToken(token).ifPresent(rt -> {
                rt.setRevoked(true);
                refreshTokenRepository.save(rt);
            });
        }
        clearRefreshCookie(response);
    }

    @Transactional
    public void forgotPassword(ForgotPasswordRequest request) {
        // Always return success to prevent email enumeration
        userRepository.findByEmail(request.getEmail().toLowerCase().trim()).ifPresent(user -> {
            if (user.isEnabled()) {
                String otp = otpService.generateOtp(user.getEmail(), OtpToken.OtpType.PASSWORD_RESET);
                emailService.sendOtpEmail(user.getEmail(), otp, OtpToken.OtpType.PASSWORD_RESET);
            }
        });
    }

    @Transactional
    public void resetPassword(ResetPasswordRequest request) {
        User user = userRepository.findByEmail(request.getEmail().toLowerCase().trim())
                .orElseThrow(() -> new AuthException("Account not found."));

        otpService.validateOtp(request.getEmail(), request.getOtp(), OtpToken.OtpType.PASSWORD_RESET);

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        user.setFailedAttempts(0);
        user.setLockTime(null);
        userRepository.save(user);

        // Revoke all refresh tokens after password reset
        refreshTokenRepository.revokeAllByUser(user);
    }

    private void handleFailedAttempt(User user) {
        int attempts = user.getFailedAttempts() + 1;
        user.setFailedAttempts(attempts);
        if (attempts >= MAX_FAILED_ATTEMPTS) {
            user.setLockTime(LocalDateTime.now());
        }
        userRepository.save(user);
    }

    private String createRefreshToken(User user) {
        String tokenValue = UUID.randomUUID().toString();
        RefreshToken refreshToken = RefreshToken.builder()
                .token(tokenValue)
                .user(user)
                .expiresAt(LocalDateTime.now().plusSeconds(refreshTokenExpiry / 1000))
                .build();
        refreshTokenRepository.save(refreshToken);
        return tokenValue;
    }

    private void setRefreshCookie(HttpServletResponse response, String token) {
        Cookie cookie = new Cookie(REFRESH_COOKIE, token);
        cookie.setHttpOnly(true);
        cookie.setPath("/api/auth/refresh");
        cookie.setMaxAge((int) (refreshTokenExpiry / 1000));
        response.addCookie(cookie);

        // Also add cookie for logout path
        Cookie logoutCookie = new Cookie(REFRESH_COOKIE, token);
        logoutCookie.setHttpOnly(true);
        logoutCookie.setPath("/api/auth/logout");
        logoutCookie.setMaxAge((int) (refreshTokenExpiry / 1000));
        response.addCookie(logoutCookie);
    }

    private void clearRefreshCookie(HttpServletResponse response) {
        Cookie cookie = new Cookie(REFRESH_COOKIE, "");
        cookie.setHttpOnly(true);
        cookie.setPath("/api/auth/refresh");
        cookie.setMaxAge(0);
        response.addCookie(cookie);

        Cookie logoutCookie = new Cookie(REFRESH_COOKIE, "");
        logoutCookie.setHttpOnly(true);
        logoutCookie.setPath("/api/auth/logout");
        logoutCookie.setMaxAge(0);
        response.addCookie(logoutCookie);
    }

    private String extractRefreshCookie(HttpServletRequest request) {
        Cookie cookie = WebUtils.getCookie(request, REFRESH_COOKIE);
        return cookie != null ? cookie.getValue() : null;
    }
}
