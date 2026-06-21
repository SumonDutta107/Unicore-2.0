# Entity Relationship and Relational Mapping for All-in-One Campus Platform

**Bachelor of Science in Computer Science & Engineering**

---

**Authors:**

- Shrabonti Paul — ID: 2304101
- Sumon Dutta — ID: 2304107
- Woishika Das — ID: 2304112

**Department of Computer Science and Engineering**
Chittagong University of Engineering and Technology (CUET)
Kaptai Highway, Chattogram 4349, Bangladesh

**June, 2026**

---

## Report Details

| Field | Details |
|---|---|
| Student 1 | Shrabonti Paul (ID: 2304101) |
| Student 2 | Sumon Dutta (ID: 2304107) |
| Student 3 | Woishika Das (ID: 2304112) |
| Session | 2023 – 2024 |
| Supervisor | Md. Atiqul Islam Rizvi |
| Designation | Assistant Professor, Dept. of CSE |
| Department | Computer Science & Engineering |
| Program | B.Sc. Engineering |
| Tentative Title | All-in-One Campus Platform |
| Course Title | Database Management Systems (Sessional) |
| Course Code | CSE-252 |

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Entity Descriptions and Relationships](#2-entity-descriptions-and-relationships)
3. [Relationships and Cardinality](#3-relationships-and-cardinality)
4. [Relationship Mapping Explanation](#4-relationship-mapping-explanation)
5. [Conclusion](#5-conclusion)

---

## 1. Introduction

This report presents the Entity Relationship (ER) Diagram for a web-based centralized campus management platform named **Unicore Student Service Management System**. An ER diagram is a database design tool used to represent entities, attributes, and relationships with their cardinalities. It helps describe the logical structure of a database and ensures proper data organization.

The Unicore system manages the following in an organized manner:
- Departments, students, courses, and course registrations
- Halls, hall assignments, hall fees, and dining fees
- Washing machines and vending machines
- Library fines and the digital wallet
- Exam routines, class schedules, and the academic calendar

Data is stored in separate tables and connected through relationships using primary and foreign keys. This reduces redundancy, maintains consistency, and improves data accuracy. The system enables efficient management of student records, course enrollment, residential hall services, campus payments, and academic scheduling.

The ER diagram provides a clear representation of the database structure and relationships among entities. By applying proper cardinality constraints and relational mapping, the system ensures efficient and reliable management of campus-related information.

---

## 2. Entity Descriptions and Relationships

### 2.1 department

Represents an academic department of the university.

**Attributes:**
- `department_code` *(Primary Key)*
- `name`

**Relationships:** A department has students studying in it and offers courses.

---

### 2.2 student

Represents a registered student of the university. Stores the student's basic information, department, and session.

**Attributes:**
- `student_id` *(Primary Key)*
- `student_name`, `student_email`, `session_year`

**Relationships:** Studies in a department, owns a wallet, has library fines, enrolled in course registrations, assigned to a hall, purchases vending items, and views academic calendar.

---

### 2.3 course

Represents a course offered by a department. Stores course code, name, credits, semester, and slot.

**Attributes:**
- `course_id` *(Primary Key)*
- `code`, `name`, `credits`, `semester`, `slot`

**Relationships:** Offered by a department, registered through course_registration, examined in exam_routine, and scheduled as class_schedule.

---

### 2.4 course_registration

Represents a student's enrollment record for courses in a particular semester.

**Attributes:**
- `course_reg_id` *(Primary Key)*
- `semester`, `registration_date`

**Relationships:** Enrolled by a student and for a course.

---

### 2.5 Mycampus_Wallet

Represents a student's digital wallet used for campus transactions. Stores balance and last update time.

**Attributes:**
- `wallet_id` *(Primary Key)*
- `balance`, `last_updated`

**Relationships:** Owned by a student.

---

### 2.6 Library_Fine

Represents a fine issued to a student for library-related violations.

**Attributes:**
- `fine_id` *(Primary Key)*
- `amount`, `status`, `issue_date`, `submission_date`

**Relationships:** A student has library fines.

---

### 2.7 Hall

Represents a residential hall of the university. Stores the hall name and capacity.

**Attributes:**
- `hall_id` *(Primary Key)*
- `name`, `capacity`

**Relationships:** A student is assigned to a hall. Contains washing machines and is charged hall_dues.

---

### 2.8 hall_dues

Represents the dues (hall fee or dining fee) charged to a hall for a student. Stores the due type, session, month, amount, deadline, and submission status.

**Attributes:**
- `due_id` *(Primary Key)*
- `due_type`, `session`, `month`, `amount`, `deadline`, `submission_date`

**Relationships:** Charged for a student and charged by a hall.

---

### 2.9 washing_machine

Represents a washing machine installed in a hall.

**Attributes:**
- `machine_id` *(Primary Key)*
- `label`

**Relationships:** Contained in a hall and has washing_slots.

---

### 2.10 washing_slots

Represents a booked time slot for using a washing machine.

**Attributes:**
- `slot_id` *(Primary Key)*
- `slot_date`, `slot_time`, `status`

**Relationships:** Belongs to a washing_machine.

---

### 2.11 vending_machine

Represents a vending machine installed on campus.

**Attributes:**
- `vending_id` *(Primary Key)*
- `location`, `status`, `machine_type`

**Relationships:** Available at vending_items (with stock).

---

### 2.12 vending_items

Represents an item that can be purchased from vending machines.

**Attributes:**
- `item_id` *(Primary Key)*
- `item_name`, `price`

**Relationships:** Available at vending_machine and purchased by students.

---

### 2.13 academic_calendar

Represents an academic event such as exams, holidays, or registration periods.

**Attributes:**
- `academic_calender_id` *(Primary Key)*
- `start_date`, `end_date`, `event_type`

**Relationships:** Viewed by students.

---

### 2.14 exam_routine

Represents the scheduled exam of a course.

**Attributes:**
- `exam_id` *(Primary Key)*
- `exam_date`, `start_time`, `room_no`

**Relationships:** A course is examined in exam_routine.

---

### 2.15 class_schedule

Represents the weekly class schedule of a course.

**Attributes:**
- `class_schedule_id` *(Primary Key)*
- `day_of_week`, `start_time`, `end_time`, `room`

**Relationships:** A course is scheduled as class_schedule.

---

## 3. Relationships and Cardinality

### 3.1 department and student
- **Relationship:** `studies_in`
- **Cardinality:** 1:N (One-to-Many)
- **Explanation:** A department has multiple students, while each student belongs to exactly one department.

### 3.2 department and course
- **Relationship:** `offers`
- **Cardinality:** 1:N (One-to-Many)
- **Explanation:** A department offers multiple courses, while each course belongs to one department.

### 3.3 student and Mycampus_Wallet
- **Relationship:** `owns`
- **Cardinality:** 1:1 (One-to-One)
- **Explanation:** A student owns exactly one wallet, and each wallet belongs to exactly one student.

### 3.4 student and Library_Fine
- **Relationship:** `has`
- **Cardinality:** 1:N (One-to-Many)
- **Explanation:** A student can have multiple library fines, while each fine belongs to one student.

### 3.5 student and course_registration
- **Relationship:** `enrolled_in`
- **Cardinality:** 1:N (One-to-Many)
- **Explanation:** A student enrolls in multiple course registrations, while each registration belongs to one student.

### 3.6 course and course_registration
- **Relationship:** `for_courses`
- **Cardinality:** 1:N (One-to-Many)
- **Explanation:** A course can be linked to multiple course registrations, while each registration is for one course.

### 3.7 student and Hall
- **Relationship:** `assigned_to`
- **Cardinality:** N:1 (Many-to-One)
- **Explanation:** Many students are assigned to one hall, while each student is assigned to exactly one hall.

### 3.8 Hall and washing_machine
- **Relationship:** `contains`
- **Cardinality:** 1:N (One-to-Many)
- **Explanation:** A hall contains multiple washing machines, while each washing machine belongs to one hall.

### 3.9 washing_machine and washing_slots
- **Relationship:** `has_slots`
- **Cardinality:** 1:N (One-to-Many)
- **Explanation:** A washing machine has multiple booked slots, while each slot belongs to one washing machine.

### 3.10 student and hall_dues
- **Relationship:** `charged_for`
- **Cardinality:** 1:N (One-to-Many)
- **Explanation:** A student is charged multiple due records over different sessions and months, while each due record is charged for one student.

### 3.11 Hall and hall_dues
- **Relationship:** `charged_by`
- **Cardinality:** 1:N (One-to-Many)
- **Explanation:** A hall is associated with multiple due records, while each due record is charged by exactly one hall.

### 3.12 vending_machine and vending_items
- **Relationship:** `available_at` (has stock)
- **Cardinality:** M:N (Many-to-Many)
- **Explanation:** A vending machine offers multiple items, and an item can be available at multiple vending machines. This relationship also stores the `stock` attribute.

### 3.13 student and vending_items
- **Relationship:** `purchases`
- **Cardinality:** M:N (Many-to-Many)
- **Explanation:** A student can purchase multiple vending items over time, and each item can be purchased by multiple students.

### 3.14 student and academic_calendar
- **Relationship:** `views`
- **Cardinality:** M:N (Many-to-Many)
- **Explanation:** A student can view multiple academic calendar events, and each event can be viewed by multiple students.

### 3.15 course and exam_routine
- **Relationship:** `examined_in`
- **Cardinality:** 1:N (One-to-Many)
- **Explanation:** A course can have multiple exam routine entries, while each exam entry belongs to one course.

### 3.16 course and class_schedule
- **Relationship:** `scheduled_as`
- **Cardinality:** 1:N (One-to-Many)
- **Explanation:** A course can have multiple class schedule entries, while each schedule entry belongs to one course.

---

## 4. Relationship Mapping Explanation

### 4.1 department
- **Attributes:** `department_code` (PK), `name`
- **Foreign Key:** None
- **References:** `department_code` is referenced by `student` and `course` as a foreign key.

### 4.2 student
- **Attributes:** `student_id` (PK), `student_name`, `student_email`, `session_year`, `department_code`, `academic_calender_id`, `due_id`, `hall_id`
- **Foreign Keys:** `department_code` → `department(department_code)`, `academic_calender_id` → `academic_calendar(academic_calender_id)`, `due_id` → `hall_dues(due_id)`, `hall_id` → `Hall(hall_id)`
- **References:** `student_id` is referenced by `Mycampus_Wallet`, `library_fine`, `course_registration`, `exam_routine` context, and `purchases`.

### 4.3 Mycampus_Wallet
- **Attributes:** `wallet_id` (PK), `balance`, `last_updated`, `student_id`
- **Foreign Key:** `student_id` → `student(student_id)`

### 4.4 library_fine
- **Attributes:** `fine_id` (PK), `amount`, `status`, `issue_date`, `submission_date`, `student_id`
- **Foreign Key:** `student_id` → `student(student_id)`

### 4.5 course
- **Attributes:** `course_id` (PK), `code`, `name`, `credits`, `semester`, `slot`, `department_code`
- **Foreign Key:** `department_code` → `department(department_code)`
- **References:** `course_id` is referenced by `course_registration`, `exam_routine`, and `class_schedule`.

### 4.6 course_registration
- **Attributes:** `course_reg_id` (PK), `semester`, `registration_date`, `student_id`, `course_id`
- **Foreign Keys:** `student_id` → `student(student_id)`, `course_id` → `course(course_id)`

### 4.7 hall_dues
- **Attributes:** `due_id` (PK), `due_type`, `session`, `month`, `amount`, `deadline`, `submission_date`, `hall_id`
- **Foreign Key:** `hall_id` → `Hall(hall_id)`
- **References:** `due_id` is referenced by `student` as a foreign key.

### 4.8 Hall
- **Attributes:** `hall_id` (PK), `name`, `capacity`
- **Foreign Key:** None
- **References:** `hall_id` is referenced by `student`, `hall_dues`, and `washing_machine`.

### 4.9 washing_machine
- **Attributes:** `machine_id` (PK), `label`, `hall_id`
- **Foreign Key:** `hall_id` → `Hall(hall_id)`
- **References:** `machine_id` is referenced by `washing_slots`.

### 4.10 washing_slots
- **Attributes:** `slot_id` (PK), `slot_date`, `slot_time`, `status`, `machine_id`
- **Foreign Key:** `machine_id` → `washing_machine(machine_id)`

### 4.11 vending_machine
- **Attributes:** `vending_id` (PK), `location`, `status`, `machine_type`
- **Foreign Key:** None
- **References:** `vending_id` is referenced by `available_at`.

### 4.12 vending_items
- **Attributes:** `item_id` (PK), `item_name`, `price`
- **Foreign Key:** None
- **References:** `item_id` is referenced by `available_at` and `purchases`.

### 4.13 available_at
- **Attributes:** `vending_id` (PK, FK), `item_id` (PK, FK), `stock`
- **Foreign Keys:** `vending_id` → `vending_machine(vending_id)`, `item_id` → `vending_items(item_id)`

### 4.14 purchases
- **Attributes:** `student_id` (PK, FK), `item_id` (PK, FK)
- **Foreign Keys:** `student_id` → `student(student_id)`, `item_id` → `vending_items(item_id)`

### 4.15 exam_routine
- **Attributes:** `exam_id` (PK), `exam_date`, `start_time`, `room_no`, `course_id`
- **Foreign Key:** `course_id` → `course(course_id)`

### 4.16 class_schedule
- **Attributes:** `class_schedule_id` (PK), `day_of_week`, `start_time`, `end_time`, `room`, `course_id`
- **Foreign Key:** `course_id` → `course(course_id)`

### 4.17 academic_calendar
- **Attributes:** `academic_calender_id` (PK), `start_date`, `end_date`, `event_type`
- **Foreign Key:** None
- **References:** `academic_calender_id` is referenced by `student` as a foreign key.

---

## 5. Conclusion

The ER diagram helps us understand the structure of the **Unicore Student Service Management System** database and the relationships between entity sets, providing a clear view of the project. Through this analysis, the necessary entities and their attributes were identified, ensuring that each entity is properly defined with primary keys and meaningful relationships.

There is no need to increase the number of attributes for the entities, as the current design is sufficient and well-structured. Most entities are connected through strong relationships, and different types of cardinality — such as one-to-one, one-to-many, and many-to-many — have been clearly defined, along with the dependency of weak entities such as `washing_slots`, `hall_fee`, and `dining_fee` on their owner entities.

The ER diagram serves as a useful tool for database design, ensuring that the system is well-organized, efficient, and easy to manage. Similarly, the relational mapping of the Unicore system provides a clear and structured way to manage departments, students, courses, course registrations, hall assignments, hall and dining fees, washing machine bookings, vending machine purchases, library fines, the digital wallet, exam routines, class schedules, and the academic calendar.

All tables are properly connected using primary and foreign keys to maintain data accuracy and consistency. This mapping reduces data redundancy, improves data retrieval speed, and ensures smooth management of all student services — from enrollment and hall allocation to fee tracking and academic scheduling. Overall, it enhances system performance and guarantees reliable data handling throughout the system.
