
package com.learnify.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.learnify.dto.Requests.AdmissionRequest;
import com.learnify.dto.Views.AdmissionView;
import com.learnify.entity.Admission;
import com.learnify.entity.AdmissionStatus;
import com.learnify.entity.AppUser;
import com.learnify.entity.Batch;
import com.learnify.entity.Course;
import com.learnify.entity.Role;
import com.learnify.exception.ApiException;
import com.learnify.repository.AdmissionRepository;
import com.learnify.repository.BatchRepository;
import com.learnify.repository.CourseRepository;
import com.learnify.repository.UserRepository;

@Service
public class AdmissionService {

    private final AdmissionRepository admissions;
    private final CourseRepository courses;
    private final BatchRepository batches;
    private final UserRepository users;

    public AdmissionService(
            AdmissionRepository admissions,
            CourseRepository courses,
            BatchRepository batches,
            UserRepository users
    ) {
        this.admissions = admissions;
        this.courses = courses;
        this.batches = batches;
        this.users = users;
    }

    // STUDENT APPLIES FOR ADMISSION
    @Transactional
    public AdmissionView apply(String email, AdmissionRequest r) {

        AppUser student = users.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND, "Student not found."
                ));

        if (student.getRole() != Role.STUDENT) {
            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    "Only students can apply for admission."
            );
        }

        Course course = getActiveCourse(r.courseId());

        Admission admission = new Admission();
        admission.setStudent(student);
        admission.setCourse(course);
        admission.setRemarks(r.remarks());

        if (r.batchId() != null) {
            Batch batch = getActiveBatch(r.batchId());

            validateBatchCourse(batch, course);
            ensureSeatAvailable(batch.getId(), batch.getCapacity());

            admission.setBatch(batch);
        }

        return view(admissions.save(admission));
    }

    // GET ADMISSIONS
    @Transactional(readOnly = true)
    public List<AdmissionView> list(
            String email,
            boolean adminOrFaculty
    ) {

        AppUser user = users.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND, "User not found."
                ));

        List<Admission> result = adminOrFaculty
                ? admissions.findAllByOrderByAppliedAtDesc()
                : admissions.findByStudentIdOrderByAppliedAtDesc(
                        user.getId()
                );

        return result.stream()
                .map(this::view)
                .toList();
    }

    // APPROVE ADMISSION
    @Transactional
    public AdmissionView approve(Long id) {

        Admission admission = getAdmission(id);

        if (admission.getStatus() == AdmissionStatus.REJECTED) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Rejected admission cannot be approved."
            );
        }

        if (admission.getBatch() != null) {

            Batch batch = getActiveBatch(
                    admission.getBatch().getId()
            );

            ensureSeatAvailable(
                    batch.getId(),
                    batch.getCapacity(),
                    admission.getId()
            );
        }

        admission.setStatus(AdmissionStatus.APPROVED);

        return view(admissions.save(admission));
    }

    // REJECT ADMISSION
    @Transactional
    public AdmissionView reject(Long id) {

        Admission admission = getAdmission(id);

        if (admission.getStatus() == AdmissionStatus.APPROVED) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Approved admission cannot be rejected directly."
            );
        }

        admission.setStatus(AdmissionStatus.REJECTED);

        return view(admissions.save(admission));
    }

    // ASSIGN BATCH
    @Transactional
    public AdmissionView assignBatch(Long id, Long batchId) {

        Admission admission = getAdmission(id);

        if (admission.getStatus() == AdmissionStatus.REJECTED) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Cannot assign a batch to a rejected admission."
            );
        }

        Batch batch = getActiveBatch(batchId);

        validateBatchCourse(batch, admission.getCourse());

        ensureSeatAvailable(
                batch.getId(),
                batch.getCapacity(),
                admission.getId()
        );

        admission.setBatch(batch);
        admission.setStatus(AdmissionStatus.APPROVED);

        return view(admissions.save(admission));
    }

    // CHECK BATCH CAPACITY
    private void ensureSeatAvailable(
            Long batchId,
            Integer capacity,
            Long exceptAdmissionId
    ) {

        long occupied = admissions.findAll()
                .stream()
                .filter(a ->
                        a.getBatch() != null
                        && a.getBatch().getId().equals(batchId)
                        && a.getStatus() == AdmissionStatus.APPROVED
                        && (exceptAdmissionId == null
                            || !a.getId().equals(exceptAdmissionId))
                )
                .count();

        if (occupied >= capacity) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "This batch has reached its seat capacity."
            );
        }
    }

    private void ensureSeatAvailable(Long batchId, Integer capacity) {
        ensureSeatAvailable(batchId, capacity, null);
    }

    // GET ACTIVE COURSE
    private Course getActiveCourse(Long id) {

        Course course = courses.findById(id)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND, "Course not found."
                ));

        if (!course.isActive()) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "This course is currently inactive."
            );
        }

        return course;
    }

    // GET ACTIVE BATCH
    private Batch getActiveBatch(Long id) {

        Batch batch = batches.findById(id)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND, "Batch not found."
                ));

        if (!batch.isActive()) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "This batch is currently inactive."
            );
        }

        return batch;
    }

    // CHECK WHETHER BATCH BELONGS TO COURSE
    private void validateBatchCourse(Batch batch, Course course) {

        if (!batch.getCourse().getId().equals(course.getId())) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Selected batch does not belong to this course."
            );
        }
    }

    // FIND ADMISSION
    private Admission getAdmission(Long id) {

        return admissions.findById(id)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND, "Admission not found."
                ));
    }

    // CONVERT ENTITY TO DTO
    private AdmissionView view(Admission a) {

        return new AdmissionView(
                a.getId(),
                a.getStudent().getFullName(),
                a.getStudent().getEmail(),
                a.getStudent().getId(),
                a.getCourse().getName(),
                a.getCourse().getId(),
                a.getBatch() == null ? null : a.getBatch().getName(),
                a.getBatch() == null ? null : a.getBatch().getId(),
                a.getStatus().name(),
                a.getFeeStatus(),
                a.getAppliedAt(),
                a.getRemarks()
        );
    }
}
