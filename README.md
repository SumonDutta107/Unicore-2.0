# Unicore 2.0 — All-in-One Campus Management System

> **CUET | CSE Department | Session 2023–24**  
> Authors: Shrabonti Paul (2304101) · Sumon Dutta (2304107) · Woishika Das (2304112)  
> Supervisor: Md. Atiqul Islam Rizvi, Asst. Professor, Dept. of CSE

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Java 17 + Spring Boot 3.2 |
| Database | MySQL 8 |
| DB Migration | Flyway |
| Frontend | React 18 + Tailwind CSS 3 |
| API | REST (JSON) |
| Build Tools | Maven (backend) · Vite (frontend) |

---

## Project Structure

```
Unicore-2.0/
├── backend/                          # Spring Boot application
│   ├── src/main/java/com/unicore/
│   │   ├── config/                   # CORS configuration
│   │   ├── controller/               # REST controllers (15 modules)
│   │   ├── model/                    # JPA entities (17 tables)
│   │   ├── repository/               # Spring Data JPA repositories
│   │   └── service/                  # Business logic layer
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── db/migration/             # Flyway SQL scripts (V1–V17)
│   └── pom.xml
└── frontend/                         # React + Tailwind application
    ├── src/
    │   ├── components/               # Layout, Sidebar, DataTable, Modal
    │   ├── pages/                    # 14 feature pages
    │   └── services/api.js           # Axios client
    ├── package.json
    └── vite.config.js
```

---

## Database Schema (17 Tables via Flyway)

| Migration | Table | Description |
|---|---|---|
| V1 | department | Academic departments |
| V2 | hall | Residential halls |
| V3 | academic_calendar | Academic events |
| V4 | hall_dues | Hall & dining fees |
| V5 | student | Student records |
| V6 | course | Courses offered |
| V7 | course_registration | Student enrollments |
| V8 | mycampus_wallet | Digital wallets |
| V9 | library_fine | Library fines |
| V10 | washing_machine | Hall washing machines |
| V11 | washing_slots | Booking slots |
| V12 | vending_machine | Campus vending machines |
| V13 | vending_items | Items in vending machines |
| V14 | available_at | Machine ↔ Item stock (M:N) |
| V15 | purchases | Student purchases (M:N) |
| V16 | exam_routine | Exam schedule |
| V17 | class_schedule | Weekly class timetable |

---

## REST API Endpoints

| Module | Base URL |
|---|---|
| Departments | `GET/POST/PUT/DELETE /api/departments` |
| Students | `GET/POST/PUT/DELETE /api/students` |
| Courses | `GET/POST/PUT/DELETE /api/courses` |
| Course Registrations | `GET/POST/DELETE /api/course-registrations` |
| Halls | `GET/POST/PUT/DELETE /api/halls` |
| Hall Dues | `GET/POST/PUT/DELETE /api/hall-dues` |
| Wallet | `GET/POST /api/wallets`, `PATCH /api/wallets/{id}/topup` |
| Library Fines | `GET/POST /api/library-fines`, `PATCH /api/library-fines/{id}/pay` |
| Washing Slots | `GET/POST /api/washing-slots`, `PATCH /api/washing-slots/{id}/book` |
| Vending Machines | `GET/POST/DELETE /api/vending/machines` |
| Vending Items | `GET/POST/DELETE /api/vending/items` |
| Academic Calendar | `GET/POST/PUT/DELETE /api/academic-calendar` |
| Exam Routine | `GET/POST/PUT/DELETE /api/exam-routines` |
| Class Schedule | `GET/POST/PUT/DELETE /api/class-schedules` |

---

## Getting Started

### Prerequisites
- Java 17+
- MySQL 8+
- Node.js 18+
- Maven 3.9+

### Backend Setup

```bash
# 1. Create MySQL database (Flyway auto-creates tables)
mysql -u root -p -e "CREATE DATABASE unicore_db;"

# 2. Update credentials in backend/src/main/resources/application.properties

# 3. Run the Spring Boot app
cd backend
mvn spring-boot:run
```

Backend starts at: `http://localhost:8080`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend starts at: `http://localhost:5173`

---

## Development Phases

| Phase | Status | Description |
|---|---|---|
| 1 | ✅ | Project scaffold & configuration |
| 2 | ✅ | Flyway DB migrations (17 tables) |
| 3 | ✅ | JPA entities & repositories |
| 4 | ✅ | Service layer & REST controllers |
| 5 | ✅ | React frontend — pages & components |
| 6 | ✅ | API service layer & README |
