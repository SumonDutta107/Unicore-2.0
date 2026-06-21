CREATE TABLE academic_calendar (
    academic_calendar_id BIGINT AUTO_INCREMENT NOT NULL,
    start_date           DATE NOT NULL,
    end_date             DATE NOT NULL,
    event_type           VARCHAR(100) NOT NULL,
    PRIMARY KEY (academic_calendar_id)
);
