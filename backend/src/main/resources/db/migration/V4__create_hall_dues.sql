CREATE TABLE hall_dues (
    due_id          BIGINT AUTO_INCREMENT NOT NULL,
    due_type        ENUM('HALL_FEE', 'DINING_FEE') NOT NULL,
    session         VARCHAR(20) NOT NULL,
    month           VARCHAR(20) NOT NULL,
    amount          DECIMAL(10, 2) NOT NULL,
    deadline        DATE NOT NULL,
    submission_date DATE,
    hall_id         BIGINT NOT NULL,
    PRIMARY KEY (due_id),
    CONSTRAINT fk_dues_hall FOREIGN KEY (hall_id) REFERENCES hall (hall_id)
);
