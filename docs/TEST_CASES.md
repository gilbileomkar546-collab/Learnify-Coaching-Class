# Learnify – Initial Test Cases

| No. | Test | Expected result |
|---:|---|---|
| 1 | Register with valid student details | Student account created and JWT returned |
| 2 | Register with an existing email | Conflict / duplicate email message |
| 3 | Register with an invalid email | Validation error returned |
| 4 | Register with a password shorter than 8 characters | Validation error returned |
| 5 | Login with valid demo admin credentials | JWT returned and Admin dashboard opens |
| 6 | Login with incorrect password | 401 response with safe error message |
| 7 | Call protected API without a token | Request denied |
| 8 | Student requests active courses | Course list returned |
| 9 | Student submits an admission for a valid course | Application stored with Pending status |
| 10 | Student selects a valid batch with seats | Application stores selected batch |
| 11 | Student selects a nonexistent course or batch | 404 error returned |
| 12 | Admin approves a pending admission | Status changes to Approved in MySQL |
| 13 | Non-admin attempts to approve an admission | Request denied |
| 14 | Batch is full and a new application selects it | Seat-capacity conflict returned |
| 15 | Admin assigns a batch to an admission | Batch relation saved and admission approved |
| 16 | Faculty marks attendance for an approved student in an assigned batch | Attendance record saved |
| 17 | Faculty attempts to mark attendance in another faculty's batch | Request denied |
| 18 | Faculty marks attendance for a student not approved in that batch | Validation error returned |
| 19 | Student requests another student's fee history | Request denied |
| 20 | Admin records a positive fee payment | Fee record saved |
| 21 | Admin opens dashboard statistics | Student, course, pending admission and fee totals returned |

These are test scenarios for execution. Record the actual result and screenshot after running the application locally.
