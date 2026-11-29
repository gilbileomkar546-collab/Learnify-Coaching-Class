package com.learnify.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity @Table(name="attendance", uniqueConstraints=@UniqueConstraint(name="uk_attendance_batch_student_date", columnNames={"batch_id","student_id","attendance_date"}))
public class AttendanceRecord {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(optional=false, fetch=FetchType.LAZY) @JoinColumn(name="batch_id") private Batch batch;
    @ManyToOne(optional=false, fetch=FetchType.LAZY) @JoinColumn(name="student_id") private AppUser student;
    @ManyToOne(optional=false, fetch=FetchType.LAZY) @JoinColumn(name="marked_by") private AppUser markedBy;
    @Column(name="attendance_date", nullable=false) private LocalDate attendanceDate;
    @Column(nullable=false) private boolean present;
    @Column(nullable=false) private LocalDateTime markedAt;
    @PrePersist void onCreate(){if(markedAt==null) markedAt=LocalDateTime.now();}
    public Long getId(){return id;} public Batch getBatch(){return batch;} public void setBatch(Batch v){batch=v;}
    public AppUser getStudent(){return student;} public void setStudent(AppUser v){student=v;}
    public AppUser getMarkedBy(){return markedBy;} public void setMarkedBy(AppUser v){markedBy=v;}
    public LocalDate getAttendanceDate(){return attendanceDate;} public void setAttendanceDate(LocalDate v){attendanceDate=v;}
    public boolean isPresent(){return present;} public void setPresent(boolean v){present=v;}
}
