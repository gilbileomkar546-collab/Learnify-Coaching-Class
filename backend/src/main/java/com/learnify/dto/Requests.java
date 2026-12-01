
package com.learnify.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

public class Requests {

    public record CourseRequest(
        @NotBlank String name,
        String category,
        @NotNull @Min(1) Integer durationMonths,
        @NotNull @DecimalMin("0.0") BigDecimal fees,
        @NotNull @Min(1) Integer totalSeats,
        String description
    ) {}

    public record BatchRequest(
        @NotBlank String name,
        @NotNull Long courseId,
        Long facultyId,
        @NotBlank String startTime,
        @NotBlank String endTime,
        @NotNull @Min(1) Integer capacity
    ) {}

    public record AdmissionRequest(
        @NotNull Long courseId,
        Long batchId,
        String remarks
    ) {}

    public record AttendanceRequest(
        @NotNull Long batchId,
        @NotNull Long studentId,
        @NotNull LocalDate attendanceDate,
        boolean present
    ) {}

    public record FeeRequest(
        @NotNull Long studentId,
        Long admissionId,
        @NotNull @DecimalMin(value = "0.01") BigDecimal amount,
        @NotBlank String paymentMode,
        String referenceNo,
        String remarks
    ) {}

    // CREATE AND ASSIGN TASK
    public record TaskRequest(
        @NotBlank String title,
        @NotBlank String description,
        @NotNull @FutureOrPresent LocalDate dueDate,
        Long studentId,
        Long batchId
    ) {}

    // UPDATE TASK STATUS
    public record TaskStatusRequest(
        @NotBlank
        @Pattern(regexp = "IN_PROGRESS|COMPLETED")
        String status
    ) {}
}
