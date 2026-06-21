CREATE TABLE vending_items (
    item_id   BIGINT AUTO_INCREMENT NOT NULL,
    item_name VARCHAR(100) NOT NULL,
    price     DECIMAL(8, 2) NOT NULL,
    PRIMARY KEY (item_id)
);
