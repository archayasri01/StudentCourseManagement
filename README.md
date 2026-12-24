
# Student Course Management System

## Project Overview

Student Course Management System is a Spring Boot REST API application that manages students, courses, and student course enrollments.

The application supports CRUD operations and uses Hibernate/JPA to store and retrieve data from MySQL.

## Tech Stack

- Java 21
- Spring Boot 4.0.1
- Spring Data JPA
- Hibernate
- MySQL
- Maven
- REST API
- Postman

## Features

### Student Management
- Create student
- View all students
- View student by ID
- Update student
- Delete student
- Search students by department

### Course Management
- Create course
- View all courses
- View course by ID
- Update course
- Delete course
- Search courses by name

### Enrollment Management
- Enroll a student in a course
- View all enrollments
- View enrollments by student ID
- View enrollments by course ID
- Delete enrollment

### Additional Features
- One-to-Many and Many-to-One relationships
- Input validation
- Custom exception handling
- MySQL database integration

## Database Structure

- students
- courses
- enrollments

The enrollments table connects students and courses using foreign keys.

## Project Architecture

The application follows a layered architecture:

- Controller Layer – Handles HTTP requests and responses.
- Service Layer – Contains business logic.
- Repository Layer – Communicates with the database using Spring Data JPA.
- Entity Layer – Represents database tables.
- Exception Layer – Handles application errors and validation exceptions.

## Exception Handling

- 404 Not Found – Resource does not exist.
- 400 Bad Request – Invalid input or validation failure.
- 500 Internal Server Error – Unexpected server error.
## API Endpoints

### Students

| Method | Endpoint |
|---|---|
| POST | /api/students |
| GET | /api/students |
| GET | /api/students/{id} |
| PUT | /api/students/{id} |
| DELETE | /api/students/{id} |
| GET | /api/students/department/{department} |

### Courses

| Method | Endpoint |
|---|---|
| POST | /api/courses |
| GET | /api/courses |
| GET | /api/courses/{id} |
| PUT | /api/courses/{id} |
| DELETE | /api/courses/{id} |
| GET | /api/courses/name/{courseName} |

### Enrollments

| Method | Endpoint |
|---|---|
| POST | /api/enrollments/student/{studentId}/course/{courseId} |
| GET | /api/enrollments |
| GET | /api/enrollments/student/{studentId} |
| GET | /api/enrollments/course/{courseId} |
| DELETE | /api/enrollments/{id} |

## How to Run

1. Clone the repository.
2. Open the project in IntelliJ IDEA.
3. Create a MySQL database named student_course_db.
4. Configure DB_USERNAME and DB_PASSWORD as environment variables before running the application.
5. Reload Maven dependencies.
6. Run DemoApplication.java.

The application runs at:

http://localhost:8080

## Author

Archayasri K

GitHub: https://github.com/archayasri01