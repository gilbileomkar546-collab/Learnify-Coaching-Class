# LEARNIFY – COACHING CLASS ADMISSION SYSTEM
# TEST CASE REPORT

**Project Name:** Learnify – Coaching Class Admission System  
**Developed By:** Omkar Gilbile  
**Project Type:** Java Full Stack Project  
**Frontend:** React.js  
**Backend:** Java Spring Boot  
**Database:** MySQL  
**Testing Status:** Completed  
**Total Test Cases:** 24  

---

## 1. Introduction

This document contains the test cases performed for the Learnify – Coaching Class Admission System. The purpose of testing is to verify that the system works correctly, handles invalid inputs, protects user data, and supports the admission management workflow.

## 2. Testing Objectives

- Verify Admin, Student, and Faculty login.
- Verify role-based access and permissions.
- Test student, faculty, course, and batch management.
- Verify the admission approval workflow.
- Test attendance and fee management.
- Verify form validation and error handling.
- Check student data privacy.

## 3. Test Environment

| Component | Details |
|---|---|
| Operating System | Windows |
| Frontend | React.js |
| Backend | Java Spring Boot |
| Programming Language | Java 21 |
| Database | MySQL 8 |
| API Documentation | Swagger |
| API Testing Tool | Postman |
| Browser | Google Chrome |
| IDE | Visual Studio Code |

## 4. Test Cases

| Test ID | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC01 | Admin login with valid credentials | Admin dashboard should open | Admin dashboard opened | PASS |
| TC02 | Student login with valid credentials | Student dashboard should open | Student dashboard opened | PASS |
| TC03 | Faculty login with valid credentials | Faculty dashboard should open | Faculty dashboard opened | PASS |
| TC04 | Login with invalid credentials | Login should be rejected | Invalid login rejected | PASS |
| TC05 | Register student using an existing email | Duplicate registration should be rejected | Duplicate registration rejected | PASS |
| TC06 | Access protected API without authentication | Access should be denied | HTTP 403 Forbidden received | PASS |
| TC07 | Student tries to access another student's private records | Access should be restricted | Student can view only their own records | PASS |
| TC08 | View available courses | Course list should be displayed | Courses displayed successfully | PASS |
| TC09 | Create a new course as Admin | Course should be saved | Course created successfully | PASS |
| TC10 | Create a batch as Admin | Batch should be saved | Batch created successfully | PASS |
| TC11 | Submit an admission application | Application should be submitted | Admission submitted successfully | PASS |
| TC12 | Admin approves a pending admission | Admission status should change to APPROVED | Admission approved successfully | PASS |
| TC13 | Student checks admission status | Updated admission status should be displayed | Updated status displayed | PASS |
| TC14 | Faculty views assigned batches | Only assigned batches should be displayed | Assigned batches displayed | PASS |
| TC15 | Faculty marks student attendance | Attendance should be saved | Attendance saved successfully | PASS |
| TC16 | Student views attendance | Student's own attendance should be displayed | Own attendance displayed | PASS |
| TC17 | Admin records a fee payment | Payment record should be saved | Payment recorded successfully | PASS |
| TC18 | Student views fee history | Student's own payment history should be displayed | Fee history displayed | PASS |
| TC19 | Admin opens reports | Dashboard reports should be displayed | Reports displayed successfully | PASS |
| TC20 | Submit an empty course form | Required field validation should appear | Empty form validation displayed | PASS |
| TC21 | Apply for a batch that has reached capacity | Additional admission should be prevented | Full batch restriction verified | PASS |
| TC22 | Enter a negative payment amount | Invalid payment should be rejected | Negative payment rejected | PASS |
| TC23 | Search for existing and non-existing students | Search should return matching results or no results | Student search worked correctly | PASS |
| TC24 | Register a new student with valid details | Student account should be created | Student registration successful | PASS |

## 5. Test Execution Summary

| Description | Result |
|---|---:|
| Total Test Cases | 24 |
| Passed | 24 |
| Failed | 0 |
| Pending | 0 |
| Pass Percentage | 100% |

**Pass Percentage = (Passed Test Cases / Total Test Cases) × 100**

**Pass Percentage = (24 / 24) × 100 = 100%**

## 6. Conclusion

The Learnify – Coaching Class Admission System was tested for its main features, including authentication, role-based access, course and batch management, student admission, attendance, fee payment, and reports.

All 24 test cases listed in this report passed during the recorded testing. No failed or pending test cases remain in this test report.

The system is ready for the final project demonstration, subject to the remaining documentation and submission checks.

---

**Prepared By:** Omkar Gilbile  
**Project:** Learnify – Coaching Class Admission System