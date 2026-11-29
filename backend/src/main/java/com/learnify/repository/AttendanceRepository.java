
package com.learnify.repository;

import com.learnify.entity.AttendanceRecord;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface AttendanceRepository
        extends JpaRepository<AttendanceRecord, Long> {

    List<AttendanceRecord> findByStudentIdOrderByAttendanceDateDesc(
            Long studentId
    );

    boolean existsByBatchIdAndStudentIdAndAttendanceDate(
            Long batchId,
            Long studentId,
            LocalDate attendanceDate
    );

    // GET ALL ATTENDANCE RECORDS
    List<AttendanceRecord> findAllByOrderByAttendanceDateDesc();
}