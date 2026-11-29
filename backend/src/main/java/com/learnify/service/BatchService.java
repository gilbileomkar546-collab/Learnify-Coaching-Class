
package com.learnify.service;

import java.time.LocalTime;
import java.time.format.DateTimeParseException;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.learnify.dto.Requests.BatchRequest;
import com.learnify.dto.Views.BatchView;
import com.learnify.dto.Views.FacultyView;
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
public class BatchService {

    private final BatchRepository batches;
    private final CourseRepository courses;
    private final UserRepository users;
    private final AdmissionRepository admissions;

    public BatchService(
            BatchRepository batches,
            CourseRepository courses,
            UserRepository users,
            AdmissionRepository admissions
    ) {
        this.batches = batches;
        this.courses = courses;
        this.users = users;
        this.admissions = admissions;
    }

    // GET ALL ACTIVE BATCHES
    @Transactional(readOnly = true)
    public List<BatchView> all() {
        return batches.findByActiveTrueOrderByNameAsc()
                .stream()
                .map(this::view)
                .toList();
    }

    // GET ALL FACULTY MEMBERS
    @Transactional(readOnly = true)
    public List<FacultyView> getAllFaculty() {
        return users.findByRole(Role.FACULTY)
                .stream()
                .map(user -> new FacultyView(
                        user.getId(),
                        user.getFullName(),
                        user.getEmail(),
                        user.getPhone()
                ))
                .toList();
    }

    // CREATE BATCH
    @Transactional
    public BatchView create(BatchRequest r) {

        validateBatch(r);

        Batch batch = new Batch();

        batch.setName(r.name().trim());
        batch.setCourse(getActiveCourse(r.courseId()));
        batch.setFaculty(getFaculty(r.facultyId()));
        batch.setStartTime(r.startTime());
        batch.setEndTime(r.endTime());
        batch.setCapacity(r.capacity());

        return view(batches.save(batch));
    }

    // UPDATE BATCH
    @Transactional
    public BatchView update(Long id, BatchRequest r) {

        validateBatch(r);

        Batch batch = getActiveBatch(id);

        batch.setName(r.name().trim());
        batch.setCourse(getActiveCourse(r.courseId()));
        batch.setFaculty(getFaculty(r.facultyId()));
        batch.setStartTime(r.startTime());
        batch.setEndTime(r.endTime());
        batch.setCapacity(r.capacity());

        long occupied = admissions.findAll()
                .stream()
                .filter(a -> a.getBatch() != null
                        && a.getBatch().getId().equals(id)
                        && a.getStatus() == AdmissionStatus.APPROVED)
                .count();

        if (r.capacity() < occupied) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "Capacity cannot be less than approved students (" + occupied + ")."
            );
        }

        return view(batches.save(batch));
    }

    // DELETE BATCH (SOFT DELETE)
    @Transactional
    public void delete(Long id) {

        Batch batch = getActiveBatch(id);

        long occupied = admissions.findAll()
                .stream()
                .filter(a -> a.getBatch() != null
                        && a.getBatch().getId().equals(id)
                        && a.getStatus() == AdmissionStatus.APPROVED)
                .count();

        if (occupied > 0) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "Cannot delete this batch because it has approved students."
            );
        }

        batch.setActive(false);
        batches.save(batch);
    }

    // VALIDATE BATCH DETAILS
    private void validateBatch(BatchRequest r) {

        if (r.name() == null || r.name().isBlank()) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Batch name is required."
            );
        }

        if (r.courseId() == null) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Please select a course."
            );
        }

        if (r.capacity() == null || r.capacity() < 1) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Batch capacity must be at least 1."
            );
        }

        try {
            LocalTime start = LocalTime.parse(r.startTime());
            LocalTime end = LocalTime.parse(r.endTime());

            if (!end.isAfter(start)) {
                throw new ApiException(
                        HttpStatus.BAD_REQUEST,
                        "End time must be later than start time."
                );
            }

        } catch (DateTimeParseException | NullPointerException e) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Please enter valid batch timings."
            );
        }
    }

    // GET ACTIVE COURSE
    private Course getActiveCourse(Long id) {

        Course course = courses.findById(id)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "Course not found."
                ));

        if (!course.isActive()) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Cannot assign an inactive course."
            );
        }

        return course;
    }

    // GET FACULTY MEMBER
    private AppUser getFaculty(Long id) {

        if (id == null) {
            return null;
        }

        AppUser faculty = users.findById(id)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "Faculty not found."
                ));

        if (faculty.getRole() != Role.FACULTY) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Selected user is not a faculty member."
            );
        }

        return faculty;
    }

    // GET ACTIVE BATCH
    private Batch getActiveBatch(Long id) {

        Batch batch = batches.findById(id)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "Batch not found."
                ));

        if (!batch.isActive()) {
            throw new ApiException(
                    HttpStatus.NOT_FOUND,
                    "Batch is inactive."
            );
        }

        return batch;
    }

    // CONVERT ENTITY TO DTO
    private BatchView view(Batch batch) {

        return new BatchView(
                batch.getId(),
                batch.getName(),
                batch.getCourse().getId(),
                batch.getCourse().getName(),
                batch.getFaculty() == null
                        ? null : batch.getFaculty().getId(),
                batch.getFaculty() == null
                        ? null : batch.getFaculty().getFullName(),
                batch.getStartTime(),
                batch.getEndTime(),
                batch.getCapacity(),
                batch.isActive()
        );
    }
}
