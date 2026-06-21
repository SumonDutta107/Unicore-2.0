CREATE TABLE washing_slots (
    slot_id    BIGINT AUTO_INCREMENT NOT NULL,
    slot_date  DATE NOT NULL,
    slot_time  TIME NOT NULL,
    status     ENUM('AVAILABLE', 'BOOKED') NOT NULL DEFAULT 'AVAILABLE',
    machine_id BIGINT NOT NULL,
    PRIMARY KEY (slot_id),
    CONSTRAINT fk_slot_machine FOREIGN KEY (machine_id) REFERENCES washing_machine (machine_id)
);
