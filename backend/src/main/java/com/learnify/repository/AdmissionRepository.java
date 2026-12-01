
package com.learnify.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.learnify.entity.Admission;
import com.learnify.entity.AdmissionStatus;
import com.learnify.entity.AppUser;

public interface AdmissionRepository extends JpaRepository<Admission, Long> {

    List<Admission> findAllByOrderByAppliedAtDesc();

    List<Admission> findByStudentIdOrderByAppliedAtDesc(Long studentId);

    long countByStatus(AdmissionStatus status);

    boolean existsByStudentIdAndBatchIdAndStatus(
            Long studentId,
            Long batchId,
            AdmissionStatus status
    );

    boolean existsByStudentId(Long studentId);

    // Find approved admissions in a selected batch
    List<Admission> findByBatchIdAndStatus(
            Long batchId,
            AdmissionStatus status
    );

    // Find unique approved students in a selected batch
    @Query("""
        SELECT DISTINCT a.student
        FROM Admission a
        WHERE a.batch.id = :batchId
        AND a.status = :status
    """)
    List<AppUser> findDistinctStudentsByBatchIdAndStatus(
            @Param("batchId") Long batchId,
            @Param("status") AdmissionStatus status
    );

    // Get approved students from batches assigned to a faculty member
    @Query("""
        SELECT DISTINCT a.student
        FROM Admission a
        JOIN a.batch b
        WHERE b.faculty.id = :facultyId
        AND a.status = :status
    """)
    List<AppUser> findStudentsByFacultyAndStatus(
            @Param("facultyId") Long facultyId,
            @Param("status") AdmissionStatus status
    );
}
