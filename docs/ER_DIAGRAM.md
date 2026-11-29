# Learnify Database ER Diagram

```mermaid
erDiagram
  USERS ||--o{ ADMISSIONS : submits
  COURSES ||--o{ ADMISSIONS : receives
  COURSES ||--o{ BATCHES : offers
  BATCHES ||--o{ ADMISSIONS : assigns
  USERS ||--o{ BATCHES : teaches
  USERS ||--o{ ATTENDANCE : attends
  BATCHES ||--o{ ATTENDANCE : records
  USERS ||--o{ ATTENDANCE : marks
  USERS ||--o{ FEE_RECORDS : pays
  ADMISSIONS ||--o{ FEE_RECORDS : has

  USERS {
    bigint id PK
    varchar full_name
    varchar email UK
    varchar password
    varchar phone
    varchar role
    datetime created_at
  }
  COURSES {
    bigint id PK
    varchar name
    varchar category
    int duration_months
    decimal fees
    int total_seats
    boolean active
  }
  BATCHES {
    bigint id PK
    varchar name
    bigint course_id FK
    bigint faculty_id FK
    varchar start_time
    varchar end_time
    int capacity
    boolean active
  }
  ADMISSIONS {
    bigint id PK
    bigint student_id FK
    bigint course_id FK
    bigint batch_id FK
    varchar status
    varchar fee_status
    datetime applied_at
  }
  ATTENDANCE {
    bigint id PK
    bigint batch_id FK
    bigint student_id FK
    bigint marked_by FK
    date attendance_date
    boolean present
  }
  FEE_RECORDS {
    bigint id PK
    bigint student_id FK
    bigint admission_id FK
    decimal amount
    varchar payment_mode
    varchar reference_no
    datetime paid_on
  }
```

Note: The `users` table stores Admin, Student and Faculty accounts using the `role` field. The `admissions` record stores the selected batch, so a separate `batch_students` join table is not required by this implementation. Fee transactions are stored in `fee_records`.
