
```mermaid
erDiagram
    USERS {
        int user_id PK
        string name
        string email
        string password
        string role
    }

    STUDENTS {
        int student_id PK
        int user_id FK
        string phone
    }

    FACULTY {
        int faculty_id PK
        int user_id FK
        string specialization
    }

    COURSES {
        int course_id PK
        string name
        decimal fees
        int duration_months
    }

    BATCHES {
        int batch_id PK
        int course_id FK
        int faculty_id FK
        int capacity
    }

    ADMISSIONS {
        int admission_id PK
        int student_id FK
        int course_id FK
        int batch_id FK
        string status
    }

    BATCH_STUDENTS {
        int id PK
        int batch_id FK
        int student_id FK
    }

    ATTENDANCE {
        int attendance_id PK
        int student_id FK
        int batch_id FK
        date attendance_date
        boolean present
    }

    FEE_RECORDS {
        int fee_id PK
        int student_id FK
        decimal total_fees
        decimal paid_amount
    }

    PAYMENT_HISTORY {
        int payment_id PK
        int fee_id FK
        decimal amount
        string payment_mode
    }

    USERS ||--o| STUDENTS : has
    USERS ||--o| FACULTY : has
    COURSES ||--o{ BATCHES : contains
    FACULTY ||--o{ BATCHES : teaches
    STUDENTS ||--o{ ADMISSIONS : submits
    COURSES ||--o{ ADMISSIONS : selected_for
    BATCHES ||--o{ ADMISSIONS : preferred
    BATCHES ||--o{ BATCH_STUDENTS : contains
    STUDENTS ||--o{ BATCH_STUDENTS : joins
    STUDENTS ||--o{ ATTENDANCE : has
    BATCHES ||--o{ ATTENDANCE : records
    STUDENTS ||--o{ FEE_RECORDS : has
    FEE_RECORDS ||--o{ PAYMENT_HISTORY : includes
```
