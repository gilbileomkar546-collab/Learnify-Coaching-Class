# Learnify REST API Endpoints

Base URL: `http://localhost:8080/api`

## Authentication

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | Public | Register a student account |
| POST | `/auth/login` | Public | Sign in and receive a JWT |

## Courses and batches

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/courses` | Public | List active courses |
| POST | `/courses` | Admin | Create a course |
| GET | `/batches` | Public | List active batches |
| POST | `/batches` | Admin | Create a batch |

## Admissions

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/admissions` | Student | Submit an admission application |
| GET | `/admissions` | Admin/Faculty/Student | List all applications for Admin/Faculty; own applications for Student |
| PUT | `/admissions/{id}/approve` | Admin | Approve an application |
| PUT | `/admissions/{id}/reject` | Admin | Reject an application |
| PUT | `/admissions/{id}/assign-batch?batchId=1` | Admin | Assign a batch and approve the admission |

## Students, attendance, fees and dashboard

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/students` | Admin/Faculty | List student accounts |
| GET | `/students/{id}/fees` | Admin/Faculty/own Student | Get fee records for a student |
| POST | `/attendance` | Admin/assigned Faculty | Mark attendance for an approved student in a batch |
| GET | `/attendance/student/{studentId}` | Admin/Faculty/own Student | View student attendance |
| POST | `/fees` | Admin | Record a fee payment |
| GET | `/dashboard/stats` | Admin | Get dashboard statistics |

## Example API payloads

### Register student

```json
{
  "fullName": "Student Name",
  "email": "student@example.com",
  "password": "ChangeMe123",
  "phone": "9876543210"
}
```

### Login

```json
{
  "email": "admin@learnify.demo",
  "password": "learnify123"
}
```

### Submit admission

```json
{
  "courseId": 1,
  "batchId": 1,
  "remarks": "I prefer the morning batch."
}
```

### Create a course (Admin)

```json
{
  "name": "Data Analytics",
  "category": "Technology",
  "durationMonths": 4,
  "fees": 12500,
  "totalSeats": 30,
  "description": "Introductory analytics course."
}
```

### Create a batch (Admin)

```json
{
  "name": "Morning Batch",
  "courseId": 1,
  "facultyId": 2,
  "startTime": "09:00",
  "endTime": "11:00",
  "capacity": 25
}
```

### Mark attendance (Faculty)

```json
{
  "batchId": 1,
  "studentId": 3,
  "attendanceDate": "2026-11-24",
  "present": true
}
```

### Record fee payment (Admin)

```json
{
  "studentId": 3,
  "admissionId": 1,
  "amount": 5000,
  "paymentMode": "CASH",
  "referenceNo": "RCPT-001",
  "remarks": "First instalment"
}
```

For protected routes, add this HTTP header:

```text
Authorization: Bearer <token returned by /auth/login>
```

Swagger UI: `http://localhost:8080/swagger-ui.html`
