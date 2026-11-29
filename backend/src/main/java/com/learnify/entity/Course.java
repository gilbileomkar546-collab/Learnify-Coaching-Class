package com.learnify.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity @Table(name="courses")
public class Course {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false, length=120) private String name;
    @Column(length=80) private String category;
    @Column(nullable=false) private Integer durationMonths;
    @Column(nullable=false, precision=10, scale=2) private BigDecimal fees;
    @Column(nullable=false) private Integer totalSeats;
    @Column(length=1000) private String description;
    @Column(nullable=false) private boolean active=true;
    public Long getId(){return id;} public String getName(){return name;} public void setName(String v){name=v;}
    public String getCategory(){return category;} public void setCategory(String v){category=v;}
    public Integer getDurationMonths(){return durationMonths;} public void setDurationMonths(Integer v){durationMonths=v;}
    public BigDecimal getFees(){return fees;} public void setFees(BigDecimal v){fees=v;}
    public Integer getTotalSeats(){return totalSeats;} public void setTotalSeats(Integer v){totalSeats=v;}
    public String getDescription(){return description;} public void setDescription(String v){description=v;}
    public boolean isActive(){return active;} public void setActive(boolean v){active=v;}
}
