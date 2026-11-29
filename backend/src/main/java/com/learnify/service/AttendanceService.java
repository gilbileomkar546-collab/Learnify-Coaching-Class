
package com.learnify.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.learnify.dto.Requests.AttendanceRequest;
import com.learnify.dto.Views.AttendanceView;
import com.learnify.entity.AdmissionStatus;
import com.learnify.entity.AppUser;
import com.learnify.entity.AttendanceRecord;
import com.learnify.entity.Batch;
import com.learnify.entity.Role;
import com.learnify.exception.ApiException;
import com.learnify.repository.AdmissionRepository;
import com.learnify.repository.AttendanceRepository;
import com.learnify.repository.BatchRepository;
import com.learnify.repository.UserRepository;

@Service
public class AttendanceService {

    private final AttendanceRepository records;
    private final BatchRepository batches;
    private final UserRepository users;
    private final AdmissionRepository admissions;

    public AttendanceService(
            AttendanceRepository records,
            BatchRepository batches,
            UserRepository users,
            AdmissionRepository admissions
    ) {
        this.records = records;
        this.batches = batches;
        this.users = users;
        this.admissions = admissions;
    }

    // MARK ATTENDANCE
    @Transactional
    public AttendanceView mark(String email, AttendanceRequest r) {

        AppUser marker = users.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND, "User not found."
                ));

        if (marker.getRole() != Role.ADMIN
                && marker.getRole() != Role.FACULTY) {
            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    "Only Admin and Faculty can mark attendance."
            );
        }

        Batch batch = batches.findById(r.batchId())
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND, "Batch not found."
                ));

        if (!batch.isActive()) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Cannot mark attendance for an inactive batch."
            );
        }

        // FACULTY CAN MARK ONLY THEIR OWN ASSIGNED BATCH
        if (marker.getRole() == Role.FACULTY
                && (batch.getFaculty() == null
                || !batch.getFaculty().getId().equals(marker.getId()))) {

            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    "You are not assigned to this batch."
            );
        }

        AppUser student = users.findById(r.studentId())
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND, "Student not found."
                ));

        if (student.getRole() != Role.STUDENT) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Selected user is not a student."
            );
        }

        boolean approved = admissions
                .existsByStudentIdAndBatchIdAndStatus(
                        student.getId(),
                        batch.getId(),
                        AdmissionStatus.APPROVED
                );

        if (!approved) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "The student is not approved for this batch."
            );
        }

        boolean alreadyMarked =
                records.existsByBatchIdAndStudentIdAndAttendanceDate(
                        batch.getId(),
                        student.getId(),
                        r.attendanceDate()
                );

        if (alreadyMarked) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "Attendance has already been marked for this student on this date."
            );
        }

        AttendanceRecord attendance = new AttendanceRecord();

        attendance.setBatch(batch);
        attendance.setStudent(student);
        attendance.setMarkedBy(marker);
        attendance.setAttendanceDate(r.attendanceDate());
        attendance.setPresent(r.present());

        return view(records.save(attendance));
    }

    // GET STUDENT ATTENDANCE
    @Transactional(readOnly = true)
    public List<AttendanceView> byStudent(
            Long studentId,
            String viewerEmail
    ) {

        AppUser viewer = users.findByEmailIgnoreCase(viewerEmail)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND, "User not found."
                ));

        AppUser student = users.findById(studentId)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND, "Student not found."
                ));

        if (student.getRole() != Role.STUDENT) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Selected user is not a student."
            );
        }

        if (viewer.getRole() == Role.STUDENT
                && !viewer.getId().equals(studentId)) {
            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    "You cannot view another student's attendance."
            );
        }

        if (viewer.getRole() != Role.ADMIN
                && viewer.getRole() != Role.FACULTY
                && viewer.getRole() != Role.STUDENT) {
            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    "You are not allowed to view attendance."
            );
        }

        List<AttendanceRecord> attendance =
                records.findByStudentIdOrderByAttendanceDateDesc(studentId);

        // FACULTY CAN VIEW ONLY THEIR ASSIGNED BATCH RECORDS
        if (viewer.getRole() == Role.FACULTY) {

            attendance = attendance.stream()
                    .filter(a -> a.getBatch().getFaculty() != null
                            && a.getBatch().getFaculty().getId()
                                    .equals(viewer.getId()))
                    .toList();

            // DENY ACCESS IF STUDENT HAS NO ATTENDANCE IN FACULTY'S BATCH
            if (attendance.isEmpty()) {
                throw new ApiException(
                        HttpStatus.FORBIDDEN,
                        "This student does not belong to your assigned batches."
                );
            }
        }

        return attendance.stream()
                .map(this::view)
                .toList();
    }

    // GET ALL ATTENDANCE RECORDS - ADMIN
    @Transactional(readOnly = true)
    public List<AttendanceView> allAttendance() {

        return records.findAllByOrderByAttendanceDateDesc()
                .stream()
                .map(this::view)
                .toList();
    }

    // CONVERT ENTITY TO DTO
    private AttendanceView view(AttendanceRecord a) {

        return new AttendanceView(
                a.getId(),
                a.getStudent().getFullName(),
                a.getBatch().getName(),
                a.getAttendanceDate(),
                a.isPresent()
        );
    }
}
