CREATE TABLE library_fine (
    fine_id         BIGINT AUTO_INCREMENT NOT NULL,
    amount          DECIMAL(10, 2) NOT NULL,
    status          ENUM('PENDING', 'PAID') NOT NULL DEFAULT 'PENDING',
    issue_date      DATE NOT NULL,
    submission_date DATE,
    student_id      VARCHAR(20) NOT NULL,
    PRIMARY KEY (fine_id),
    CONSTRAINT fk_fine_student FOREIGN KEY (student_id) REFERENCES student (student_id)
);
