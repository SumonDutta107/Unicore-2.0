CREATE TABLE otp_tokens (
    id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    email      VARCHAR(255) NOT NULL,
    otp        VARCHAR(6)   NOT NULL,
    type       VARCHAR(30)  NOT NULL,
    expires_at DATETIME     NOT NULL,
    is_used    BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at DATETIME     NOT NULL,
    INDEX idx_otp_email_type (email, type)
);
