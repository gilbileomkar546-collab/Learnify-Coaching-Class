
package com.learnify.controller;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.learnify.dto.Requests.TaskRequest;
import com.learnify.dto.Requests.TaskStatusRequest;
import com.learnify.dto.Views.TaskView;
import com.learnify.service.TaskService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskService service;

    public TaskController(TaskService service) {
        this.service = service;
    }

    // ADMIN: CREATE TASK FOR A STUDENT OR BATCH
    @PostMapping
    public List<TaskView> createTask(
            Authentication authentication,
            @Valid @RequestBody TaskRequest request) {

        return service.createTask(
                authentication.getName(),
                request
        );
    }

    // ADMIN: VIEW ALL ASSIGNED TASKS
    @GetMapping
    public List<TaskView> allTasks(Authentication authentication) {

        return service.allTasks(authentication.getName());
    }

    // STUDENT: VIEW OWN TASKS
    @GetMapping("/my")
    public List<TaskView> myTasks(Authentication authentication) {

        return service.myTasks(authentication.getName());
    }

    // STUDENT: UPDATE TASK STATUS
    @PutMapping("/assignments/{assignmentId}/status")
    public TaskView updateStatus(
            Authentication authentication,
            @PathVariable Long assignmentId,
            @Valid @RequestBody TaskStatusRequest request) {

        return service.updateStatus(
                authentication.getName(),
                assignmentId,
                request.status()
        );
    }
}
