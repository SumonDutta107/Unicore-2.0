CREATE TABLE purchases (
    student_id    VARCHAR(20) NOT NULL,
    item_id       BIGINT NOT NULL,
    purchased_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    quantity      INT NOT NULL DEFAULT 1,
    PRIMARY KEY (student_id, item_id, purchased_at),
    CONSTRAINT fk_purchase_student FOREIGN KEY (student_id) REFERENCES student (student_id),
    CONSTRAINT fk_purchase_item    FOREIGN KEY (item_id)    REFERENCES vending_items (item_id)
);
