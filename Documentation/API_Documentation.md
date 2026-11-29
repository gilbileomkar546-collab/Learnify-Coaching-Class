
# Learnify – Coaching Class Admission System
## API Documentation

### 1. Project Information

- Project Name: Learnify Coaching Class Admission System
- Backend: Java Spring Boot
- Frontend: React.js
- Database: MySQL
- API Type: REST API
- Authentication: JWT Token

### 2. Base URL

```text
http://localhost:8080/api
```

### 3. Authentication

The system uses JWT authentication.

After successful login, the server returns a JWT token.

For protected APIs, add this header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

### 4. Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /auth/register | Register a student |
| POST | /auth/login | Admin or student login |

**Student Registration Request**

```json
{
  "fullName": "New Student",
  "email": "newstudent@example.com",
  "password": "ChangeMe123",
  "phone": "9876543210"
}
```

**Login Request**

```json
{
  "email": "admin@learnify.demo",
  "password": "learnify123",
  "role": "ADMIN"
}
```

### 5. Course APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /courses | View all courses |
| POST | /courses | Create a course |

**Create Course Request**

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

### 6. Batch APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /batches | View all batches |
| POST | /batches | Create a batch |

**Create Batch Request**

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

### 7. Admission APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /admissions | Submit admission |
| GET | /admissions | View admissions |
| PUT | /admissions/{id}/approve | Approve admission |
| PUT | /admissions/{id}/reject | Reject admission |
| PUT | /admissions/{id}/assign-batch?batchId={batchId} | Assign batch |

**Submit Admission Request**

```json
{
  "courseId": 1,
  "batchId": 1,
  "remarks": "I prefer the morning batch."
}
```

### 8. Student APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /students | View students |

### 9. Attendance APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /attendance | Mark attendance |
| GET | /attendance/student/{studentId} | View student attendance |

**Mark Attendance Request**

```json
{
  "batchId": 1,
  "studentId": 4,
  "attendanceDate": "2026-11-24",
  "present": true
}
```

### 10. Fee APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /fees | Record fee payment |
| GET | /students/{id}/fees | View student fee history |

**Record Payment Request**

```json
{
  "studentId": 4,
  "admissionId": 1,
  "amount": 5000,
  "paymentMode": "CASH",
  "referenceNo": "RCPT-001",
  "remarks": "First instalment"
}
```

### 11. Dashboard API

| Method | Endpoint | Description |
|---|---|---|
| GET | /dashboard/stats | View dashboard statistics |

### 12. HTTP Methods

| Method | Purpose |
|---|---|
| GET | Retrieve data |
| POST | Create or submit data |
| PUT | Update existing data |
| DELETE | Delete data |

### 13. Common HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Bad request |
| 401 | Unauthorized |
| 403 | Access forbidden |
| 404 | Resource not found |
| 500 | Internal server error |

### 14. API Testing

APIs can be tested using Postman.

Testing steps:

1. Start the Spring Boot backend.
2. Open Postman.
3. Set the base URL.
4. Login and obtain the JWT token.
5. Add the token to protected API requests.
6. Send requests and check the responses.

### 15. Conclusion

The Learnify REST API connects the React frontend with the Spring Boot backend and MySQL database. It supports authentication, course management, batch management, student admissions, attendance, fee records and dashboard statistics.
