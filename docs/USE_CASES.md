# Learnify Use Cases

```mermaid
flowchart LR
  Student([Student])
  Admin([Admin])
  Faculty([Faculty])
  Register[Register / Login]
  Browse[Browse courses and batches]
  Apply[Submit admission application]
  Status[View admission status]
  Fees[View fee history]
  Manage[Manage courses and batches]
  Approve[Approve / reject admission]
  Assign[Assign approved student to batch]
  Reports[View dashboard statistics]
  Mark[Mark attendance]
  Student --> Register
  Student --> Browse
  Student --> Apply
  Student --> Status
  Student --> Fees
  Admin --> Register
  Admin --> Manage
  Admin --> Approve
  Admin --> Assign
  Admin --> Reports
  Faculty --> Register
  Faculty --> Mark
```

## Actors

- **Student:** registers, browses courses, applies, and checks the status of their own admissions and payment/attendance records.
- **Admin:** manages courses/batches, reviews applications, approves or rejects them, assigns batches and reviews dashboard figures.
- **Faculty:** marks attendance for approved students in batches assigned to that faculty account.
