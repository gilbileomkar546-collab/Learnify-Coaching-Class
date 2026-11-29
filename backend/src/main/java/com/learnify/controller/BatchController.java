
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

import com.learnify.dto.Requests.BatchRequest;
import com.learnify.dto.Views.BatchView;
import com.learnify.dto.Views.FacultyView;
import com.learnify.service.BatchService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/batches")
public class BatchController {

    private final BatchService service;

    public BatchController(BatchService service) {
        this.service = service;
    }

    // GET ALL ACTIVE BATCHES
    @GetMapping
    public List<BatchView> all() {
        return service.all();
    }

    // CREATE BATCH
    @PostMapping
    public BatchView create(@Valid @RequestBody BatchRequest request) {
        return service.create(request);
    }

    // UPDATE BATCH
    @PutMapping("/{id}")
    public BatchView update(
            @PathVariable Long id,
            @Valid @RequestBody BatchRequest request) {
        return service.update(id, request);
    }

    // DELETE BATCH
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    // GET ALL FACULTY MEMBERS
    @GetMapping("/faculty")
    public List<FacultyView> faculty() {
        return service.getAllFaculty();
    }
}
