CREATE TABLE class_schedule (
    class_schedule_id BIGINT AUTO_INCREMENT NOT NULL,
    day_of_week       ENUM('SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY') NOT NULL,
    start_time        TIME NOT NULL,
    end_time          TIME NOT NULL,
    room              VARCHAR(30) NOT NULL,
    course_id         BIGINT NOT NULL,
    PRIMARY KEY (class_schedule_id),
    CONSTRAINT fk_schedule_course FOREIGN KEY (course_id) REFERENCES course (course_id)
);
