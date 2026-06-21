CREATE TABLE vending_machine (
    vending_id   BIGINT AUTO_INCREMENT NOT NULL,
    location     VARCHAR(150) NOT NULL,
    status       ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
    machine_type VARCHAR(50) NOT NULL,
    PRIMARY KEY (vending_id)
);
