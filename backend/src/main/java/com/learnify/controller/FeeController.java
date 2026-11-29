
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

import com.learnify.dto.Requests.FeeRequest;
import com.learnify.dto.Views.FeeView;
import com.learnify.service.FeeService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/fees")
public class FeeController {

    private final FeeService service;

    public FeeController(FeeService service) {
        this.service = service;
    }

    // RECORD PAYMENT
    @PostMapping
    public FeeView add(@Valid @RequestBody FeeRequest request) {
        return service.add(request);
    }

    // ADMIN: GET ALL PAYMENT HISTORY
    @GetMapping
    public List<FeeView> allPayments(Authentication auth) {

        if (auth == null || auth.getAuthorities().stream()
                .noneMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only Admin can view all payment records."
            );
        }

        return service.allPayments();
    }

    // GET PAYMENT HISTORY BY STUDENT
    @GetMapping("/{studentId}")
    public List<FeeView> byStudent(
            @PathVariable Long studentId,
            Authentication auth
    ) {

        if (auth == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Authentication required."
            );
        }

        try {
            return service.byStudent(studentId, auth.getName());
        } catch (com.learnify.exception.ApiException ex) {
            throw new ResponseStatusException(
                    ex.getStatus(),
                    ex.getMessage()
            );
        }
    }
}
