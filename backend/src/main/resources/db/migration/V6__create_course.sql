CREATE TABLE course (
    course_id       BIGINT AUTO_INCREMENT NOT NULL,
    code            VARCHAR(20) NOT NULL UNIQUE,
    name            VARCHAR(150) NOT NULL,
    credits         INT NOT NULL,
    semester        INT NOT NULL,
    slot            VARCHAR(10),
    department_code VARCHAR(20) NOT NULL,
    PRIMARY KEY (course_id),
    CONSTRAINT fk_course_dept FOREIGN KEY (department_code) REFERENCES department (department_code)
);
