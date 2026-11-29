package com.learnify.dto;
import jakarta.validation.constraints.*; import java.math.BigDecimal; import java.time.LocalDate;
public class Requests {
  public record CourseRequest(@NotBlank String name, String category, @NotNull @Min(1) Integer durationMonths, @NotNull @DecimalMin("0.0") BigDecimal fees, @NotNull @Min(1) Integer totalSeats, String description) {}
  public record BatchRequest(@NotBlank String name, @NotNull Long courseId, Long facultyId, @NotBlank String startTime, @NotBlank String endTime, @NotNull @Min(1) Integer capacity) {}
  public record AdmissionRequest(@NotNull Long courseId, Long batchId, String remarks) {}
  public record AttendanceRequest(@NotNull Long batchId, @NotNull Long studentId, @NotNull LocalDate attendanceDate, boolean present) {}
  public record FeeRequest(@NotNull Long studentId, Long admissionId, @NotNull @DecimalMin(value="0.01") BigDecimal amount, @NotBlank String paymentMode, String referenceNo, String remarks) {}
}
