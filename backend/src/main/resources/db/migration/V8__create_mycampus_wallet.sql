CREATE TABLE mycampus_wallet (
    wallet_id    BIGINT AUTO_INCREMENT NOT NULL,
    balance      DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    last_updated DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    student_id   VARCHAR(20) NOT NULL UNIQUE,
    PRIMARY KEY (wallet_id),
    CONSTRAINT fk_wallet_student FOREIGN KEY (student_id) REFERENCES student (student_id)
);
