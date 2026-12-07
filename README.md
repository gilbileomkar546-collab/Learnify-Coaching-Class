# Learnify – Coaching Class Admission System

## 1. Project Overview

Learnify is a web-based Coaching Class Admission Management System developed to simplify and digitize the daily activities of a coaching institute.

The system provides a centralized platform for managing student registration, courses, batches, faculty, admissions, attendance, fee payments, task assignments and reports.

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
- Create tasks for individual students or entire batches.
- View assigned tasks and their completion status.
- View dashboard statistics and reports.

### Student
- Register and login.
- View available courses and batches.
- Apply for admission.
- Check admission status.
- View personal attendance records.
- View fee payment history.
- View assigned tasks.
- Update task status to In Progress or Completed.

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
11. Task Assignment

## 6. Project Folder Structure

```text
learnify-fullstack/
│
├── .github/
│   └── workflows/
│       └── deploy-frontend.yml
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
│   ├── package-lock.json
│   └── vite.config.js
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

Install the following software before running the project:

- Java Development Kit (JDK) 21
- Node.js and npm
- MySQL Server 8
- Apache Maven
- Visual Studio Code
- Modern web browser

## 8. Database Setup

1. Start MySQL Server.
2. Open MySQL Workbench.
3. Create a database named `learnify_db`.

```sql
CREATE DATABASE learnify_db;
```

4. To restore the supplied sample database, open and import:

`Documentation/Learnify_Database.sql`

5. Execute the imported SQL script to restore the database tables and sample data.

**Important:** Import the SQL backup into an empty database. The script contains DROP TABLE statements and can replace existing tables and their data.

### Database Configuration

Configure the following environment variables before starting the backend:

- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`
- `JWT_SECRET`

Use your own local MySQL username and password. Never upload actual passwords or secret keys to GitHub.

## 9. Backend Setup

Open PowerShell or the VS Code terminal.

Navigate to the backend directory:

```powershell
cd D:\learnify-fullstack\backend
```

Configure the database environment variables using your local MySQL details.

Example:

```powershell
$env:DB_URL = "jdbc:mysql://localhost:3306/learnify_db"
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = Read-Host "Enter your MySQL password"
```

Generate a JWT secret for the current PowerShell session:

```powershell
$bytes = New-Object byte[] 48
[System.Security.Cryptography.RandomNumberGenerator]::Fill($bytes)
$env:JWT_SECRET = [Convert]::ToBase64String($bytes)
Write-Host "JWT_SECRET configured successfully."
```

Start the Spring Boot backend:

```powershell
mvn spring-boot:run
```

Backend URL:

`http://localhost:8080`

API Base URL:

`http://localhost:8080/api`

Keep the backend terminal running while using the application.

**Note:** The environment variables must be configured again in a new terminal session.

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

Start the React frontend:

```powershell
npm run dev
```

Open the local frontend URL displayed in the terminal. It is usually:

`http://localhost:5173`

Keep the frontend terminal running while using the application.

## 11. API Documentation

Learnify provides REST APIs for authentication, students, courses, batches, admissions, attendance, fees, tasks and dashboard statistics.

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
- Individual student task assignment.
- Batch-wise task assignment.
- Student task status updates.
- Dashboard statistics.
- Reports and data management.
- Form validation and error handling.

## 13. Testing

The project includes a test case report documenting 24 application test cases.

- Total documented test cases: 24
- Passed: 24
- Failed: 0
- Reported pass percentage: 100%

These results represent the application tests documented in the report; they should not be interpreted as 24 executed Postman tests.

Refer to `Documentation/Test_Case_Report.md` for test case details.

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

## 15. GitHub Repository

The complete project source code and documentation are maintained on GitHub.

Repository:

https://github.com/gilbileomkar546-collab/Learnify-Coaching-Class-Admission-System

The frontend is also published using GitHub Pages.

Website:

https://gilbileomkar546-collab.github.io/Learnify-Coaching-Class-Admission-System/

**Note:** GitHub Pages hosts the frontend only. The backend and MySQL database must be configured and running separately for complete application functionality.

## 16. Future Enhancements

- Online payment gateway integration.
- Student document upload.
- Email and SMS notifications.
- Advanced analytics and reporting.
- Deployment to a cloud server.

## 17. Project Objective

The main objective of Learnify is to provide a centralized digital platform for coaching class administration.

It aims to reduce manual work, improve admission management, organize course and batch information, track attendance, manage task assignments and maintain fee payment records.

## 18. Conclusion

Learnify demonstrates the development of a full-stack web application using React.js, Java Spring Boot and MySQL.

The system provides separate access for Admin, Student and Faculty and supports the main activities of a coaching institute through a centralized application.

**Developed By:** Omkar Gilbile

**Learn. Grow. Succeed.**