# LEARNIFY
## COACHING CLASS ADMISSION SYSTEM
### Final Project Report

**Technology Stack:** React.js, Java Spring Boot and MySQL

**Project Type:** Java Full Stack Industrial Project

**Submitted By:** Omkar Gilbile

**Project:** Coaching Class Admission System

---

# 1. Introduction

Learnify is a Coaching Class Admission System developed to help coaching institutes manage their daily activities.

The system provides a platform for students to register, view courses, apply for admission and check their admission status.

The admin can manage students, faculty, courses, batches, admissions and fee payments. Faculty members can view their assigned batches and manage student attendance.

The project uses React.js for the frontend, Java Spring Boot for the backend and MySQL for database management.

# 2. Project Objectives

The main objectives are:

1. To simplify the student admission process.
2. To manage courses and batches.
3. To maintain student and faculty records.
4. To manage admission applications.
5. To record student fee payments.
6. To maintain attendance records.
7. To provide separate access for Admin, Student and Faculty.
8. To reduce manual paperwork and improve data management.

# 3. Technology Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Java | Backend programming |
| Spring Boot | REST API development |
| MySQL | Database management |
| Spring Data JPA | Database operations |
| Hibernate | Object-relational mapping |
| Spring Security | Application security |
| JWT | User authentication |
| Postman | API testing |
| VS Code | Code editing |
| MySQL Workbench | Database management |

# 4. System Requirements

## Hardware Requirements

- Computer or laptop
- Minimum 4 GB RAM
- Internet connection for installation and development
- Keyboard and mouse

## Software Requirements

- Windows operating system
- Java Development Kit
- Node.js and npm
- MySQL Server
- MySQL Workbench
- Visual Studio Code
- Postman
- Web browser

# 5. User Roles

The system has three main user roles.

## 5.1 Admin

The Admin manages the complete coaching institute system.

Main functions:
- Login to admin dashboard.
- Manage students.
- Manage faculty.
- Manage courses.
- Manage batches.
- Manage admissions.
- Approve or reject applications.
- Manage fee payments.
- View reports and dashboard information.

## 5.2 Student

Students can use the system for admission-related activities.

Main functions:
- Register and log in.
- View available courses.
- Apply for admission.
- Select a preferred batch.
- View admission status.
- View fee history.
- View attendance records.

## 5.3 Faculty

Faculty members manage their assigned academic activities.

Main functions:
- Login to faculty dashboard.
- View assigned batches.
- View student lists.
- Mark student attendance.
- View batch schedules.

# 6. Main Modules

## 6.1 Authentication Module

Provides login and registration functionality and manages user access.

## 6.2 Student Management Module

Stores and manages student information.

## 6.3 Faculty Management Module

Maintains faculty details and assignments.

## 6.4 Course Management Module

Allows the Admin to manage course names, categories, duration and fees.

## 6.5 Batch Management Module

Manages batch names, timings, faculty assignments and seat capacity.

## 6.6 Admission Management Module

Allows students to submit admission applications. Admin can review and approve or reject applications.

## 6.7 Attendance Module

Allows faculty to record student attendance.

## 6.8 Fee Management Module

Maintains student fee payments and payment history.

## 6.9 Dashboard and Reports Module

Displays important information about students, courses, admissions and fees.

# 7. Project Workflow

The main workflow of Learnify is:

1. Admin logs in to the system.
2. Admin creates courses.
3. Admin creates batches with timings and seat capacity.
4. Student registers and logs in.
5. Student selects a course.
6. Student submits an admission application.
7. Admin verifies the application.
8. Admin approves or rejects the application.
9. Approved student is assigned to a batch.
10. Student fee payment is recorded.
11. Faculty marks attendance.
12. Admin monitors admissions and pending fees.

# 8. Database Design

The project uses MySQL to store application information.

The suggested database entities in the project design are:

1. USERS
2. STUDENTS
3. COURSES
4. BATCHES
5. FACULTY
6. ADMISSIONS
7. BATCH_STUDENTS
8. ATTENDANCE
9. FEE_RECORDS
10. PAYMENT_HISTORY

Primary keys and foreign keys are used to define relationships between related records.

The database is exported as an SQL file for backup and submission.

# 9. API Development and Testing

The backend provides REST APIs developed using Java Spring Boot.

Important API operations include:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/courses | View courses |
| POST | /api/admissions | Submit admission |
| GET | /api/admissions | View admissions |
| PUT | /api/admissions/{id}/approve | Approve admission |
| POST | /api/attendance | Mark attendance |
| GET | /api/students/{id}/fees | View fee history |

Postman is used to send API requests and check server responses.

The Postman collection contains authentication, course, batch, admission, student, attendance and fee requests.

# 10. Security

The system uses authentication and role-based access as part of its security design.

JWT tokens are used for authenticated API requests.

Different user roles are provided for Admin, Student and Faculty.

# 11. Testing

The project testing documentation contains 15 test cases.

The test cases cover:

- Admin login
- Student login
- Invalid login
- Student registration
- Duplicate registration
- Course listing
- Course creation
- Batch listing
- Admission submission
- Admission approval
- Admission rejection
- Attendance marking
- Fee payment
- Fee history
- Dashboard statistics

Actual results and test status should be filled after executing each test.

# 12. Project Documents

The following supporting documents are prepared for the project:

1. README file
2. Software Requirements Specification (SRS)
3. Use Case Diagram
4. ER Diagram
5. API Documentation
6. Postman Collection
7. Test Cases
8. MySQL Database Export
9. Screenshots

# 13. Advantages

- Reduces manual admission work.
- Makes student information easier to manage.
- Organizes courses and batches.
- Maintains fee payment records.
- Helps faculty manage attendance.
- Provides separate user roles.
- Stores information in a central database.

# 14. Future Enhancements

The system can be improved by adding:

- Online payment gateway.
- Automatic email and SMS notifications.
- Admission document upload.
- PDF fee receipts.
- Advanced admission reports.
- Attendance reports and analytics.
- Cloud deployment.
- Mobile application.

# 15. Conclusion

Learnify Coaching Class Admission System is designed to simplify the admission and management activities of coaching institutes.

The project combines React.js, Java Spring Boot and MySQL to provide a full-stack application.

It includes student, faculty and admin modules for managing courses, batches, admissions, attendance and fee records.

This project helped in understanding frontend development, backend development, database connectivity, REST API development and API testing.

The project can be extended with additional features to make it more useful for coaching institutes.