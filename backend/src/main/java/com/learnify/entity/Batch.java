package com.learnify.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity @Table(name="batches")
public class Batch {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false, length=80) private String name;
    @ManyToOne(optional=false, fetch=FetchType.LAZY) @JoinColumn(name="course_id") private Course course;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="faculty_id") private AppUser faculty;
    @Column(nullable=false, length=20) private String startTime;
    @Column(nullable=false, length=20) private String endTime;
    @Column(nullable=false) private Integer capacity;
    @Column(nullable=false) private boolean active=true;
    public Long getId(){return id;} public String getName(){return name;} public void setName(String v){name=v;}
    public Course getCourse(){return course;} public void setCourse(Course v){course=v;}
    public AppUser getFaculty(){return faculty;} public void setFaculty(AppUser v){faculty=v;}
    public String getStartTime(){return startTime;} public void setStartTime(String v){startTime=v;}
    public String getEndTime(){return endTime;} public void setEndTime(String v){endTime=v;}
    public Integer getCapacity(){return capacity;} public void setCapacity(Integer v){capacity=v;}
    public boolean isActive(){return active;} public void setActive(boolean v){active=v;}
}
