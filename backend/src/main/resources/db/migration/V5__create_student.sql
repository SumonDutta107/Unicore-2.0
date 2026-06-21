CREATE TABLE student (
    student_id           VARCHAR(20) NOT NULL,
    student_name         VARCHAR(100) NOT NULL,
    student_email        VARCHAR(150) NOT NULL UNIQUE,
    session_year         VARCHAR(20) NOT NULL,
    department_code      VARCHAR(20) NOT NULL,
    hall_id              BIGINT,
    academic_calendar_id BIGINT,
    due_id               BIGINT,
    PRIMARY KEY (student_id),
    CONSTRAINT fk_student_dept     FOREIGN KEY (department_code)      REFERENCES department (department_code),
    CONSTRAINT fk_student_hall     FOREIGN KEY (hall_id)              REFERENCES hall (hall_id),
    CONSTRAINT fk_student_calendar FOREIGN KEY (academic_calendar_id) REFERENCES academic_calendar (academic_calendar_id),
    CONSTRAINT fk_student_dues     FOREIGN KEY (due_id)               REFERENCES hall_dues (due_id)
);
