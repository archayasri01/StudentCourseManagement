\# Student Course Management System



\## Enterprise Java Full Stack Capstone Project



A full-stack web application for managing students, courses, and course enrollments. Built using Spring Boot, React, MySQL, and JWT-based authentication.



\## 1. Project Overview



The Student Course Management System provides a centralized platform for managing student records, academic courses, and student enrollments.



The application integrates a Spring Boot REST API backend with a responsive React frontend. It uses MySQL for persistent data storage and JWT for securing authenticated operations.



\## 2. Technology Stack



\### Backend

\- Java 21

\- Spring Boot 3.5.7

\- Spring Data JPA

\- Hibernate ORM

\- Spring Security

\- JWT Authentication

\- Maven

\- REST APIs

\- Springdoc OpenAPI / Swagger



\### Frontend

\- React

\- JavaScript

\- HTML5

\- CSS3

\- Vite

\- Axios



\### Database

\- MySQL 8



\### Development Tools

\- IntelliJ IDEA

\- Visual Studio Code

\- Postman

\- Git and GitHub



\## 3. Application Features



\### Authentication

\- User registration

\- User login

\- JWT-based authentication

\- Protected application routes



\### Student Management

\- Add students

\- View all students

\- View student by ID

\- Update student details

\- Delete students

\- Search students by department



\### Course Management

\- Add courses

\- View all courses

\- View course by ID

\- Update course details

\- Delete courses

\- Search courses by name



\### Enrollment Management

\- Enroll students in courses

\- View all enrollments

\- View enrollments by student

\- View enrollments by course

\- Delete enrollments



\### Dashboard

\- Student count

\- Course count

\- Enrollment count

\- Navigation to management modules



\### Exception Handling

\- Centralized exception handling

\- Validation error handling

\- Resource not found handling

\- Consistent error responses



\## 4. System Architecture



The application follows a layered architecture.



```text

&#x20;             React Frontend

&#x20;                   |

&#x20;                   | HTTP / REST

&#x20;                   |

&#x20;             Spring Boot API

&#x20;                   |

&#x20;         +---------+---------+

&#x20;         |         |         |

&#x20;     Controller  Service  Security

&#x20;         |         |

&#x20;         |      Repository

&#x20;         |         |

&#x20;         +---------+

&#x20;                   |

&#x20;               MySQL DB

```



\### Backend Layers



\- Controller Layer: Handles HTTP requests and responses.

\- Service Layer: Implements business logic.

\- Repository Layer: Handles database operations using Spring Data JPA.

\- Entity Layer: Represents database tables.

\- Security Layer: Handles authentication and authorization.

\- Exception Layer: Handles application exceptions centrally.



\## 5. Database Structure



Database: `student\_course\_db`



Main tables:



\- users

\- students

\- courses

\- enrollments



The enrollment records establish relationships between students and courses.



\## 6. Project Structure



```text

StudentCourseManagement/

|

+-- src/

|   +-- main/

|       +-- java/

|       |   +-- org/example/student/

|       |       +-- config/

|       |       +-- controller/

|       |       +-- dto/

|       |       +-- entity/

|       |       +-- exception/

|       |       +-- repository/

|       |       +-- security/

|       |       +-- service/

|       |

|       +-- resources/

|           +-- application.properties

|

+-- frontend/

|   +-- public/

|   +-- src/

|       +-- context/

|       +-- pages/

|       +-- services/

|       +-- App.jsx

|       +-- App.css

|       +-- main.jsx

|

+-- pom.xml

+-- README.md

```



\## 7. Application Configuration



Create a MySQL database:



```sql

CREATE DATABASE student\_course\_db;

```



Configure the following environment variables:



\- `DB\_USERNAME`

\- `DB\_PASSWORD`

\- `JWT\_SECRET`



Do not commit actual database credentials or JWT secrets to GitHub.



\## 8. How to Run the Backend



Prerequisites:

\- Java 21

\- Maven

\- MySQL



From the project root, configure the environment variables in PowerShell:



```powershell

$env:DB\_USERNAME = "root"

$env:DB\_PASSWORD = "your\_mysql\_password"

$env:JWT\_SECRET = "your\_long\_random\_secret"

```



Start the backend:



```powershell

mvn spring-boot:run

```



Backend URL:



`http://localhost:8081`



\## 9. How to Run the Frontend



Prerequisites:

\- Node.js

\- npm



Open another terminal:



```powershell

cd frontend

npm install

npm.cmd run dev

```



Frontend URL:



`http://localhost:5173`



The frontend communicates with the Spring Boot backend through REST API requests.



\## 10. API Documentation



The application provides API documentation through Swagger UI.



Swagger UI:



`http://localhost:8081/swagger-ui/index.html`



OpenAPI JSON:



`http://localhost:8081/v3/api-docs`



\## 11. REST API Endpoints



\### Students



| Method | Endpoint |

|---|---|

| POST | /api/students |

| GET | /api/students |

| GET | /api/students/{id} |

| PUT | /api/students/{id} |

| DELETE | /api/students/{id} |

| GET | /api/students/department/{department} |



\### Courses



| Method | Endpoint |

|---|---|

| POST | /api/courses |

| GET | /api/courses |

| GET | /api/courses/{id} |

| PUT | /api/courses/{id} |

| DELETE | /api/courses/{id} |

| GET | /api/courses/name/{courseName} |



\### Enrollments



| Method | Endpoint |

|---|---|

| POST | /api/enrollments/student/{studentId}/course/{courseId} |

| GET | /api/enrollments |

| GET | /api/enrollments/student/{studentId} |

| GET | /api/enrollments/course/{courseId} |

| DELETE | /api/enrollments/{id} |



\## 12. Security



The application uses JWT-based authentication.



\- Users authenticate through the login functionality.

\- Successful authentication provides a JWT.

\- The frontend uses the token for authenticated API requests.

\- Spring Security protects secured backend endpoints.



\## 13. Testing and Build



Build the frontend:



```powershell

cd frontend

npm.cmd run build

```



Build the backend from the project root:



```powershell

mvn clean package

```



\## 14. Project Demonstration



GitHub Repository:



https://github.com/archayasri01



Video Walkthrough: \[Add your video URL here]



Live Demo: \[Add your deployed application URL here, if available]



\## 15. Author



Archayasri K



GitHub: https://github.com/archayasri01



Project:Enterprise Java Full Stack Capstone Project



Application: Student Course Management System

