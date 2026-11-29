
package com.learnify.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.learnify.dto.Requests.AttendanceRequest;
import com.learnify.dto.Views.AttendanceView;
import com.learnify.service.AttendanceService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    private final AttendanceService service;

    public AttendanceController(AttendanceService service) {
        this.service = service;
    }

    // MARK ATTENDANCE
    @PostMapping
    public AttendanceView mark(
            Authentication auth,
            @Valid @RequestBody AttendanceRequest request
    ) {
        return service.mark(auth.getName(), request);
    }

    // GET ATTENDANCE BY STUDENT
    @GetMapping("/student/{studentId}")
    public List<AttendanceView> byStudent(
            @PathVariable Long studentId,
            Authentication auth
    ) {
        return service.byStudent(studentId, auth.getName());
    }

    // GET ALL ATTENDANCE - ADMIN ONLY
    @GetMapping
    public List<AttendanceView> allAttendance(Authentication auth) {

        if (auth == null || auth.getAuthorities().stream()
                .noneMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only Admin can view all attendance records."
            );
        }

        return service.allAttendance();
    }
}
