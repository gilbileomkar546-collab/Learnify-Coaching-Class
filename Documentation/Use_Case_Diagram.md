
flowchart LR
    Admin([Admin])
    Student([Student])
    Faculty([Faculty])

    subgraph Learnify["Learnify – Coaching Class Admission System"]
        A1[Login]
        A2[Manage Students]
        A3[Manage Faculty]
        A4[Manage Courses]
        A5[Manage Batches]
        A6[Manage Admissions]
        A7[Approve / Reject Admissions]
        A8[Manage Fees]
        A9[View Reports]

        S1[Register]
        S2[Login]
        S3[View Courses]
        S4[Apply for Admission]
        S5[View Admission Status]
        S6[View Payment History]

        F1[Login]
        F2[View Assigned Batches]
        F3[View Students]
        F4[Manage Attendance]
    end

    Admin --- A1
    Admin --- A2
    Admin --- A3
    Admin --- A4
    Admin --- A5
    Admin --- A6
    Admin --- A7
    Admin --- A8
    Admin --- A9

    Student --- S1
    Student --- S2
    Student --- S3
    Student --- S4
    Student --- S5
    Student --- S6

    Faculty --- F1
    Faculty --- F2
    Faculty --- F3
    Faculty --- F4
