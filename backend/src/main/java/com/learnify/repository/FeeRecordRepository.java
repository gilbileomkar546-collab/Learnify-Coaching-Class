
package com.learnify.repository;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.learnify.entity.FeeRecord;

public interface FeeRecordRepository
        extends JpaRepository<FeeRecord, Long> {

    // GET PAYMENTS BY STUDENT
    List<FeeRecord> findByStudentIdOrderByPaidOnDesc(Long studentId);

    // GET ALL PAYMENTS
    List<FeeRecord> findAllByOrderByPaidOnDesc();

    // CHECK DUPLICATE PAYMENT REFERENCE
    boolean existsByReferenceNoIgnoreCase(String referenceNo);

    // TOTAL PAYMENT AMOUNT
    @Query("select sum(f.amount) from FeeRecord f")
    BigDecimal sumAmount();

    // TOTAL AMOUNT PAID FOR AN ADMISSION
    @Query("select sum(f.amount) from FeeRecord f where f.admission.id = :admissionId")
    BigDecimal sumByAdmission(@Param("admissionId") Long admissionId);
}
