package com.learnify.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity @Table(name="admissions")
public class Admission {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(optional=false, fetch=FetchType.LAZY) @JoinColumn(name="student_id") private AppUser student;
    @ManyToOne(optional=false, fetch=FetchType.LAZY) @JoinColumn(name="course_id") private Course course;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="batch_id") private Batch batch;
    @Enumerated(EnumType.STRING) @Column(nullable=false, length=20) private AdmissionStatus status=AdmissionStatus.PENDING;
    @Column(nullable=false) private LocalDateTime appliedAt;
    @Column(length=500) private String remarks;
    @Column(nullable=false, length=20) private String feeStatus="PENDING";
    @PrePersist void onCreate(){if(appliedAt==null) appliedAt=LocalDateTime.now();}
    public Long getId(){return id;} public AppUser getStudent(){return student;} public void setStudent(AppUser v){student=v;}
    public Course getCourse(){return course;} public void setCourse(Course v){course=v;}
    public Batch getBatch(){return batch;} public void setBatch(Batch v){batch=v;}
    public AdmissionStatus getStatus(){return status;} public void setStatus(AdmissionStatus v){status=v;}
    public LocalDateTime getAppliedAt(){return appliedAt;} public String getRemarks(){return remarks;} public void setRemarks(String v){remarks=v;}
    public String getFeeStatus(){return feeStatus;} public void setFeeStatus(String v){feeStatus=v;}
}
