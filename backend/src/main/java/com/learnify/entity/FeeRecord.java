package com.learnify.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity @Table(name="fee_records")
public class FeeRecord {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(optional=false, fetch=FetchType.LAZY) @JoinColumn(name="student_id") private AppUser student;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="admission_id") private Admission admission;
    @Column(nullable=false, precision=10, scale=2) private BigDecimal amount;
    @Column(nullable=false, length=30) private String paymentMode;
    @Column(length=100) private String referenceNo;
    @Column(nullable=false) private LocalDateTime paidOn;
    @Column(length=500) private String remarks;
    @PrePersist void onCreate(){if(paidOn==null) paidOn=LocalDateTime.now();}
    public Long getId(){return id;} public AppUser getStudent(){return student;} public void setStudent(AppUser v){student=v;}
    public Admission getAdmission(){return admission;} public void setAdmission(Admission v){admission=v;}
    public BigDecimal getAmount(){return amount;} public void setAmount(BigDecimal v){amount=v;}
    public String getPaymentMode(){return paymentMode;} public void setPaymentMode(String v){paymentMode=v;}
    public String getReferenceNo(){return referenceNo;} public void setReferenceNo(String v){referenceNo=v;}
    public LocalDateTime getPaidOn(){return paidOn;} public String getRemarks(){return remarks;} public void setRemarks(String v){remarks=v;}
}
