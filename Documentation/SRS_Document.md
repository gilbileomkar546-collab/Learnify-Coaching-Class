# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)

# Learnify – Coaching Class Admission System

**Developed By:** Omkar Gilbile  
**Project Type:** Java Full Stack Industrial Project  
**Frontend:** React.js  
**Backend:** Java Spring Boot  
**Database:** MySQL  
**Version:** 1.0  
**Date:** 29 November 2026

---

# 1. Introduction

## 1.1 Purpose

The purpose of the Learnify Coaching Class Admission System is to develop a web-based application that simplifies and manages coaching class activities.

The system helps administrators, students, and faculty manage courses, batches, admissions, attendance, and fee records from one centralized platform.

## 1.2 Project Overview

Learnify is a full-stack web application developed using React.js, Java Spring Boot, and MySQL.

It provides separate access for Admin, Student, and Faculty users. Users can perform operations according to their assigned roles.

## 1.3 Scope

The system covers the following activities:

- User registration and login.
- Student and faculty management.
- Course and batch management.
- Student admission management.
- Attendance management.
- Fee payment and payment history.
- Dashboard and reports.

## 1.4 Project Objectives

1. Reduce manual paperwork.
2. Maintain student information digitally.
3. Simplify the admission process.
4. Manage courses and batches efficiently.
5. Maintain attendance records.
6. Track student fee payments.
7. Provide a user-friendly interface.
8. Improve the overall management of coaching classes.

---

# 2. User Roles

The system contains three main user roles.

## 2.1 Admin

The Admin manages the overall coaching class system.

Responsibilities:

- Log in to the admin dashboard.
- Add, update, view, and manage courses.
- Create and manage batches.
- Manage student information.
- Manage faculty information.
- View and manage admission applications.
- Approve or reject admission requests.
- Manage attendance records.
- Manage fee payments.
- View dashboard information and reports.

## 2.2 Student

The Student can access student-related features.

Responsibilities:

- Register for an account.
- Log in to the system.
- View available courses.
- View available batches.
- Apply for admission.
- Check admission status.
- View fee information.
- View payment history.

## 2.3 Faculty

The Faculty can access faculty-related features.

Responsibilities:

- Log in to the system.
- View assigned batches.
- View student information.
- Manage attendance.
- View attendance-related information.

---

# 3. Functional Requirements

Functional requirements describe the main operations performed by the application.

## 3.1 User Authentication

- Users can register and log in.
- The system validates login details.
- JWT authentication is used for secure access.
- Access is controlled according to user roles.

## 3.2 Course Management

- Admin can add new courses.
- Admin can update course details.
- Admin can view available courses.
- Admin can manage course fees and duration.
- Admin can activate or deactivate courses.

## 3.3 Batch Management

- Admin can create new batches.
- Admin can update batch information.
- Admin can set batch timing and capacity.
- Admin can assign faculty to batches.
- Users can view available batch information.

## 3.4 Student Management

- Admin can view student records.
- Admin can add or update student information.
- Admin can manage student details.
- Student information is stored in the database.

## 3.5 Faculty Management

- Admin can add faculty members.
- Admin can update faculty information.
- Admin can view faculty records.
- Faculty information is maintained in the database.

## 3.6 Admission Management

- Students can submit admission applications.
- Admin can view admission applications.
- Admin can approve or reject applications.
- Admission status can be tracked.
- Admission records are stored in the database.

## 3.7 Attendance Management

- Faculty or authorized users can manage attendance.
- Attendance records are stored in the database.
- Attendance history can be viewed.

## 3.8 Fee Management

- Admin can manage student fee records.
- Payment information can be recorded.
- Payment history can be maintained.
- Paid and remaining fee information can be tracked.

## 3.9 Dashboard

- The system provides dashboard information.
- Admin can view important management information.
- Dashboard sections provide access to different modules.

## 3.10 Reports

- The system provides a reports section.
- Admin can view available management information.
- Reports help monitor coaching class activities.

---

# 4. Non-Functional Requirements

## 4.1 Security

- The system uses authentication.
- JWT is used for secure API access.
- Role-based authorization controls access.
- Passwords should be stored securely.

## 4.2 Performance

- The system should respond to user requests efficiently.
- Database operations should be performed correctly.
- The application should support normal coaching class activities.

## 4.3 Usability

- The user interface should be simple.
- Navigation should be easy.
- Information should be displayed clearly.
- Forms should be easy to understand.

## 4.4 Reliability

- The system should store records correctly.
- Data should be retrieved accurately.
- Error messages should be displayed when operations fail.

## 4.5 Maintainability

- The source code should be organized.
- Modules should be easy to maintain.
- New features should be easy to add.

## 4.6 Compatibility

- The application should work with modern web browsers.
- The interface should support different screen sizes.

---

# 5. Hardware Requirements

| Component | Minimum Requirement |
|---|---|
| Processor | Intel i3 or equivalent |
| RAM | 4 GB |
| Storage | 10 GB available space |
| Input Devices | Keyboard and Mouse |
| Display | Standard Monitor |
| Network | Internet or Local Network |

---

# 6. Software Requirements

| Software | Technology |
|---|---|
| Operating System | Windows 10 / Windows 11 |
| Frontend | React.js |
| Programming Language | JavaScript |
| Backend | Java Spring Boot |
| Backend Language | Java 21 |
| Database | MySQL 8 |
| ORM | Spring Data JPA / Hibernate |
| API Communication | REST API |
| Authentication | JWT |
| Build Tool | Maven |
| Frontend Runtime | Node.js and npm |
| Code Editor | Visual Studio Code |
| API Testing | Postman |
| Database Tool | MySQL Workbench |
| Browser | Google Chrome or equivalent |

---

# 7. System Architecture

Learnify follows a three-layer architecture.

## 7.1 Presentation Layer

The presentation layer is developed using React.js.

Responsibilities:

- Display web pages.
- Accept user input.
- Display information from the backend.
- Provide navigation between modules.
- Communicate with backend APIs.

## 7.2 Application Layer

The application layer is developed using Java Spring Boot.

Responsibilities:

- Process user requests.
- Apply business logic.
- Validate incoming information.
- Handle authentication and authorization.
- Communicate with the database.
- Provide REST API responses.

## 7.3 Database Layer

The database layer uses MySQL.

Responsibilities:

- Store user information.
- Store student and faculty records.
- Store courses and batches.
- Store admission information.
- Store attendance records.
- Store fee and payment information.

## 7.4 Architecture Flow

User → React.js Frontend → Spring Boot REST API → MySQL Database

The response is returned from the backend to the frontend and displayed to the user.

---

# 8. Database Overview

**Database Name:** `learnify_db`

The database stores information related to coaching class operations.

## 8.1 Main Database Entities

| Entity | Description |
|---|---|
| Users | Stores user account information |
| Students | Stores student details |
| Courses | Stores course information |
| Batches | Stores batch details |
| Faculty | Stores faculty information |
| Admissions | Stores admission applications |
| Attendance | Stores attendance records |
| Fee Records | Stores student fee information |
| Payment History | Stores payment transactions |

## 8.2 Database Relationships

- A course can have multiple batches.
- A faculty member can be assigned to batches.
- A student can submit an admission application.
- A batch can contain multiple students.
- Attendance records are maintained for students.
- Fee records maintain student payment information.

---

# 9. Main System Modules

## 9.1 Home Module

Provides the home page and general information about Learnify.

## 9.2 Login Module

Provides secure login functionality for registered users.

## 9.3 Admin Dashboard

Provides administrative navigation and management information.

## 9.4 Student Module

Maintains student details and admission-related information.

## 9.5 Faculty Module

Maintains faculty details and faculty-related information.

## 9.6 Course Module

Manages available courses, duration, fees, and descriptions.

## 9.7 Batch Module

Manages batch names, timings, capacity, courses, and faculty assignments.

## 9.8 Admission Module

Manages student admission applications and their status.

## 9.9 Attendance Module

Maintains student attendance records.

## 9.10 Fee Module

Maintains fee information and payment history.

## 9.11 Reports Module

Displays available information about coaching class activities.

---

# 10. Use Cases

The following are the main use cases of the system.

| Actor | Use Case |
|---|---|
| Admin | Login |
| Admin | Manage Students |
| Admin | Manage Faculty |
| Admin | Manage Courses |
| Admin | Manage Batches |
| Admin | Manage Admissions |
| Admin | Approve or Reject Admission |
| Admin | Manage Fees |
| Admin | View Reports |
| Student | Register |
| Student | Login |
| Student | View Courses |
| Student | Apply for Admission |
| Student | View Admission Status |
| Student | View Payment History |
| Faculty | Login |
| Faculty | View Assigned Batches |
| Faculty | View Students |
| Faculty | Manage Attendance |

---

# 11. System Workflow

1. Admin logs in to the application.
2. Admin manages courses and batches.
3. Student registers for an account.
4. Student logs in and views available courses.
5. Student submits an admission application.
6. Admin reviews the application.
7. Admin approves or rejects the application.
8. The admission status is updated.
9. Fee information and payment records are managed.
10. Faculty manages attendance.
11. Admin monitors system information through the dashboard.

---

# 12. Testing Requirements

The application should be tested to verify that its main functions work correctly.

Important test scenarios include:

1. Verify valid user registration.
2. Verify duplicate registration handling.
3. Verify valid login.
4. Verify invalid login.
5. Verify unauthorized API access.
6. Verify role-based access.
7. Verify course creation.
8. Verify course listing.
9. Verify batch creation.
10. Verify student creation.
11. Verify admission submission.
12. Verify admission approval.
13. Verify admission rejection.
14. Verify attendance management.
15. Verify fee payment recording.

Actual test results should be documented separately in the test-case report.

---

# 13. Assumptions and Constraints

## 13.1 Assumptions

- Users have access to a computer or laptop.
- Users have the required login credentials.
- MySQL is available for database operations.
- The backend and frontend are configured correctly.

## 13.2 Constraints

- The application requires a working database connection.
- Access depends on the assigned user role.
- The application requires the required software environment.
- The application depends on REST API communication between frontend and backend.

---

# 14. Future Enhancements

The following features may be considered for future development:

- Online payment gateway integration.
- Email and SMS notifications.
- Automatic fee reminders.
- Downloadable admission receipts.
- Advanced reporting and analytics.
- Student document upload.
- Cloud deployment.

---

# 15. Conclusion

Learnify – Coaching Class Admission System is a Java Full Stack web application designed to simplify coaching class management.

It provides facilities for managing students, faculty, courses, batches, admissions, attendance, and fee records.

The application uses React.js for the frontend, Java Spring Boot for the backend, and MySQL for database management.

The project demonstrates the practical use of full-stack web development technologies to develop a coaching class management solution.

---

**Project Name:** Learnify – Coaching Class Admission System  
**Developed By:** Omkar Gilbile  
**Technology:** React.js, Java Spring Boot, MySQL