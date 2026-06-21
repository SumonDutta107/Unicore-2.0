CREATE TABLE course_registration (
    course_reg_id     BIGINT AUTO_INCREMENT NOT NULL,
    semester          INT NOT NULL,
    registration_date DATE NOT NULL,
    student_id        VARCHAR(20) NOT NULL,
    course_id         BIGINT NOT NULL,
    PRIMARY KEY (course_reg_id),
    CONSTRAINT fk_reg_student FOREIGN KEY (student_id) REFERENCES student (student_id),
    CONSTRAINT fk_reg_course  FOREIGN KEY (course_id)  REFERENCES course (course_id)
);
