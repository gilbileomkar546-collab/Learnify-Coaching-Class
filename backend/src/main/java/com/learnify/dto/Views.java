
package com.learnify.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class Views {

    public record CourseView(
            Long id,
            String name,
            String category,
            Integer durationMonths,
            BigDecimal fees,
            Integer totalSeats,
            String description,
            boolean active
    ) {}

    public record BatchView(
            Long id,
            String name,
            Long courseId,
            String courseName,
            Long facultyId,
            String facultyName,
            String startTime,
            String endTime,
            Integer capacity,
            boolean active
    ) {}

    public record AdmissionView(
            Long id,
            String studentName,
            String studentEmail,
            Long studentId,
            String courseName,
            Long courseId,
            String batchName,
            Long batchId,
            String status,
            String feeStatus,
            LocalDateTime appliedAt,
            String remarks
    ) {}

    public record StudentView(
            Long id,
            String fullName,
            String email,
            String phone,
            String role
    ) {}

    public record FacultyView(
            Long id,
            String fullName,
            String email,
            String phone
    ) {}

    public record AttendanceView(
            Long id,
            String studentName,
            String batchName,
            LocalDate attendanceDate,
            boolean present
    ) {}

    public record FeeView(
            Long id,
            String studentName,
            BigDecimal amount,
            String paymentMode,
            String referenceNo,
            LocalDateTime paidOn,
            String remarks
    ) {}

    // TASK ASSIGNMENT RESPONSE
    public record TaskView(
            Long assignmentId,
            Long taskId,
            String title,
            String description,
            LocalDate dueDate,
            Long studentId,
            String studentName,
            Long batchId,
            String batchName,
            String status,
            LocalDateTime assignedAt,
            LocalDateTime completedAt
    ) {}
}
