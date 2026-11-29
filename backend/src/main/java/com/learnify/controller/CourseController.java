
package com.learnify.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.learnify.dto.Requests.CourseRequest;
import com.learnify.dto.Views.CourseView;
import com.learnify.service.CourseService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    private final CourseService service;

    public CourseController(CourseService service) {
        this.service = service;
    }

    // VIEW COURSES
    @GetMapping
    public List<CourseView> all() {
        return service.all();
    }

    // CREATE COURSE
    @PostMapping
    public CourseView create(@Valid @RequestBody CourseRequest r) {
        return service.create(r);
    }

    // EDIT COURSE
    @PutMapping("/{id}")
    public CourseView update(
            @PathVariable Long id,
            @Valid @RequestBody CourseRequest r
    ) {
        return service.update(id, r);
    }

    // DELETE COURSE
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
