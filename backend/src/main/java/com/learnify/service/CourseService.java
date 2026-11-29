
package com.learnify.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.learnify.dto.Requests.CourseRequest;
import com.learnify.dto.Views.CourseView;
import com.learnify.entity.Course;
import com.learnify.exception.ApiException;
import com.learnify.repository.CourseRepository;

@Service
public class CourseService {

    private final CourseRepository repo;

    public CourseService(CourseRepository repo) {
        this.repo = repo;
    }

    // VIEW ALL ACTIVE COURSES
    @Transactional(readOnly = true)
    public List<CourseView> all() {
        return repo.findByActiveTrueOrderByNameAsc()
                .stream()
                .map(this::view)
                .toList();
    }

    // CREATE COURSE
    @Transactional
    public CourseView create(CourseRequest r) {

        Course c = new Course();

        c.setName(r.name().trim());
        c.setCategory(r.category());
        c.setDurationMonths(r.durationMonths());
        c.setFees(r.fees());
        c.setTotalSeats(r.totalSeats());
        c.setDescription(r.description());
        c.setActive(true);

        return view(repo.save(c));
    }

    // EDIT COURSE
    @Transactional
    public CourseView update(Long id, CourseRequest r) {

        Course c = repo.findById(id)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "Course not found."
                ));

        if (!c.isActive()) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Inactive courses cannot be edited."
            );
        }

        c.setName(r.name().trim());
        c.setCategory(r.category());
        c.setDurationMonths(r.durationMonths());
        c.setFees(r.fees());
        c.setTotalSeats(r.totalSeats());
        c.setDescription(r.description());

        return view(repo.save(c));
    }

    // DELETE COURSE (SOFT DELETE)
    @Transactional
    public void delete(Long id) {

        Course c = repo.findById(id)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "Course not found."
                ));

        if (!c.isActive()) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Course is already inactive."
            );
        }

        c.setActive(false);

        repo.save(c);
    }

    // CONVERT ENTITY TO RESPONSE DTO
    private CourseView view(Course c) {

        return new CourseView(
                c.getId(),
                c.getName(),
                c.getCategory(),
                c.getDurationMonths(),
                c.getFees(),
                c.getTotalSeats(),
                c.getDescription(),
                c.isActive()
        );
    }
}
