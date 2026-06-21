CREATE TABLE exam_routine (
    exam_id    BIGINT AUTO_INCREMENT NOT NULL,
    exam_date  DATE NOT NULL,
    start_time TIME NOT NULL,
    room_no    VARCHAR(20) NOT NULL,
    course_id  BIGINT NOT NULL,
    PRIMARY KEY (exam_id),
    CONSTRAINT fk_exam_course FOREIGN KEY (course_id) REFERENCES course (course_id)
);
