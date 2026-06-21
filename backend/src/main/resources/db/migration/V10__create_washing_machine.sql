CREATE TABLE washing_machine (
    machine_id BIGINT AUTO_INCREMENT NOT NULL,
    label      VARCHAR(50) NOT NULL,
    hall_id    BIGINT NOT NULL,
    PRIMARY KEY (machine_id),
    CONSTRAINT fk_machine_hall FOREIGN KEY (hall_id) REFERENCES hall (hall_id)
);
