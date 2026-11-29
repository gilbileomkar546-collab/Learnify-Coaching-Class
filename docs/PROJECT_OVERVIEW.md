# Learnify – Project Overview

## Objective

Develop an admission management system for coaching institutes to manage courses, student registrations, batches, fees and attendance.

## User roles

- Admin
- Student
- Faculty

## Main role functions

### Student panel
- Register and log in.
- Browse available courses and view duration and fees.
- Apply for admission and select a preferred batch.
- View admission status, fee history and attendance through protected APIs.

### Admin panel
- Create and manage courses, fees and batches.
- Set batch timings and seat capacity.
- Approve or reject applications.
- Assign faculty.
- Manage student records and fee payments.
- Review dashboard admission statistics.

### Faculty panel
- View assigned batches and student lists using the APIs.
- Mark attendance for approved students in their assigned batches.
- Retrieve attendance records.

## Complete project workflow

1. Admin creates courses.
2. Admin creates batches with timings and seat capacity.
3. Student registers and selects a course.
4. Student submits an admission application.
5. Admin verifies the application.
6. Admin approves or rejects the application.
7. Approved student is assigned to a batch.
8. Student fee payment is recorded.
9. Faculty marks attendance.
10. Admin monitors admissions and pending fees.

## Main database tables

`users`, `students` (student role is represented in `users`), `courses`, `batches`, `faculty` (faculty role is represented in `users`), `admissions`, `batch_students` (the selected batch relation is represented by `admissions.batch_id`), `attendance`, `fee_records`, `payment_history` (fee transactions are stored in `fee_records`).

## Architecture

```mermaid
flowchart LR
  A[React UI] -->|HTTP + JSON + JWT| B[Spring Boot Controllers]
  B --> C[Service Layer]
  C --> D[Repository Layer]
  D --> E[(MySQL Database)]
  F[Spring Security + JWT Filter] --> B
```

## Important implementation notes

The backend follows Controller, Service, Repository, Entity/DTO and Security layers. Business workflow checks are in service classes. JPA maps the application entities to MySQL tables. Passwords are BCrypt-hashed and private API routes require JWT authentication.
