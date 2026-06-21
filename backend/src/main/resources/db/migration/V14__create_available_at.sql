CREATE TABLE available_at (
    vending_id BIGINT NOT NULL,
    item_id    BIGINT NOT NULL,
    stock      INT NOT NULL DEFAULT 0,
    PRIMARY KEY (vending_id, item_id),
    CONSTRAINT fk_avail_vending FOREIGN KEY (vending_id) REFERENCES vending_machine (vending_id),
    CONSTRAINT fk_avail_item    FOREIGN KEY (item_id)    REFERENCES vending_items (item_id)
);
