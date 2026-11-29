# Learnify – Coaching Class Admission System

## 1. Project Overview

Learnify is a web-based Coaching Class Admission Management System developed to simplify and digitize the daily activities of a coaching institute.

The system provides a centralized platform for managing student registration, course details, batches, faculty, admissions, attendance, fee payments and reports.

It provides three types of users: Admin, Student and Faculty. Each user has access to features according to their role.

## 2. Developer Information

- **Developer:** Omkar Gilbile
- **Project Name:** Learnify – Coaching Class Admission System
- **Project Type:** Java Full Stack Project
- **Project Version:** 1.0

## 3. Technology Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- Spring Security
- REST APIs
- JWT Authentication
- Maven

### Database
- MySQL 8

### Development and Testing Tools
- Visual Studio Code
- MySQL Workbench
- Postman
- Swagger / OpenAPI
- Git and GitHub

## 4. User Roles

### Admin
- Login to the admin dashboard.
- Manage students and faculty.
- Add, update and delete courses.
- Manage batches and faculty assignments.
- View and manage admission applications.
- Approve or reject admissions.
- Manage fee payment records.
- View dashboard statistics and reports.

### Student
- Register and login.
- View available courses and batches.
- Apply for admission.
- Check admission status.
- View personal attendance records.
- View fee payment history.

### Faculty
- Login to the faculty portal.
- View assigned batches.
- View students in assigned batches.
- Mark student attendance.

## 5. Main Modules

1. Authentication and Authorization
2. Admin Dashboard
3. Student Management
4. Faculty Management
5. Course Management
6. Batch Management
7. Admission Management
8. Attendance Management
9. Fee Management
10. Reports

## 6. Project Folder Structure

```text
learnify-fullstack/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   ├── pom.xml
│   └── ...
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── Documentation/
│   ├── Learnify_Database.sql
│   ├── SRS_Document.md
│   ├── API_Documentation.md
│   ├── Test_Case_Report.md
│   ├── Learnify_Project_Presentation_Updated_Cover.pptx
│   ├── System_Flowchart.png
│   ├── Use_Case_Diagram.png
│   ├── ER_Diagram.png
│   └── Screenshots/
│
├── .gitignore
└── README.md
```

## 7. System Requirements

- Java Development Kit (JDK) 21
- Node.js and npm
- MySQL Server 8
- Apache Maven
- Visual Studio Code
- Modern web browser

## 8. Database Setup

1. Start the MySQL Server.
2. Create a database named `learnify_db`, or allow the application to create it.
3. Import the supplied `Learnify_Database.sql` backup if you want to restore the existing project data.
4. Configure the database connection using environment variables.

### Database Configuration

Set the following environment variables:

- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`

Never upload actual database passwords or secret keys to GitHub.

## 9. Backend Setup

Open PowerShell or the VS Code terminal.

Navigate to the backend directory:

```powershell
cd D:\learnify-fullstack\backend
```

Configure the required database environment variables and JWT secret.

Set `JWT_SECRET` to a strong, securely generated secret.

Start the Spring Boot backend:

```powershell
mvn spring-boot:run
```

Backend URL:

`http://localhost:8080`

API Base URL:

`http://localhost:8080/api`

## 10. Frontend Setup

Open another terminal.

Navigate to the frontend directory:

```powershell
cd D:\learnify-fullstack\frontend
```

Install the required packages:

```powershell
npm install
```

Start the frontend:

```powershell
npm run dev
```

Open the local frontend URL displayed in the terminal. It is usually:

`http://localhost:5173`

## 11. API Documentation

Learnify provides REST APIs for authentication, students, courses, batches, admissions, attendance, fees and dashboard statistics.

Swagger UI:

`http://localhost:8080/swagger-ui.html`

API Base URL:

`http://localhost:8080/api`

JWT authentication is used to protect authorized endpoints.

For protected API requests, include the token in the Authorization header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

Refer to `Documentation/API_Documentation.md` for API details.

## 12. Main Features

- Role-based login for Admin, Student and Faculty.
- Student registration and authentication.
- JWT-based authentication and authorization.
- Secure password hashing.
- Course management.
- Batch management and faculty assignment.
- Student admission applications.
- Admission approval and rejection.
- Attendance tracking.
- Fee payment records and history.
- Dashboard statistics.
- Reports and data management.
- Form validation and error handling.

## 13. Testing

The project includes a test case report documenting 24 application test cases.

- Total documented test cases: 24
- Passed: 24
- Failed: 0
- Reported pass percentage: 100%

Refer to `Documentation/Test_Case_Report.md` for the test case details.

These results represent the application tests documented in the report; they should not be interpreted as 24 executed Postman tests.

## 14. Documentation Files

The Documentation folder contains:

- Software Requirements Specification (SRS)
- API Documentation
- Database SQL Backup
- Test Case Report
- System Flowchart
- Use Case Diagram
- Entity Relationship Diagram (ER Diagram)
- Project Presentation
- Application Screenshots

## 15. Future Enhancements

- Online payment gateway integration.
- Student document upload.
- Email and SMS notifications.
- Advanced analytics and reporting.
- Deployment to a cloud server.

## 16. Project Objective

The main objective of Learnify is to provide a centralized digital platform for coaching class administration.

It aims to reduce manual work, improve admission management, organize course and batch information, track attendance and maintain fee payment records.

## 17. Conclusion

Learnify demonstrates the development of a full-stack web application using React.js, Java Spring Boot and MySQL.

The system provides separate access for Admin, Student and Faculty and supports the main activities of a coaching institute through a centralized application.

**Developed By:** Omkar Gilbile

**Learn. Grow. Succeed.**