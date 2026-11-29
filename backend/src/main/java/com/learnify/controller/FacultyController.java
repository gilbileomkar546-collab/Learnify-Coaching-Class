
package com.learnify.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.learnify.entity.AppUser;
import com.learnify.entity.Role;
import com.learnify.repository.UserRepository;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@RestController
@RequestMapping("/api/faculty")
public class FacultyController {

    private final UserRepository users;
    private final PasswordEncoder encoder;

    public FacultyController(
            UserRepository users,
            PasswordEncoder encoder
    ) {
        this.users = users;
        this.encoder = encoder;
    }

    // FACULTY RESPONSE
    public record FacultyView(
            Long id,
            String fullName,
            String email,
            String phone,
            String role
    ) {}

    // CREATE REQUEST
    public record CreateFacultyRequest(
            @NotBlank
            @Size(max = 100)
            String fullName,

            @NotBlank
            @Email
            @Size(max = 160)
            String email,

            @NotBlank
            @Size(min = 8, max = 72)
            String password,

            @Size(max = 20)
            String phone
    ) {}

    // UPDATE REQUEST
    public record UpdateFacultyRequest(
            @NotBlank
            @Size(max = 100)
            String fullName,

            @NotBlank
            @Email
            @Size(max = 160)
            String email,

            @Size(max = 20)
            String phone
    ) {}

    // GET ALL FACULTY
    @GetMapping
    public List<FacultyView> getAllFaculty() {

        return users.findByRole(Role.FACULTY)
                .stream()
                .map(this::toView)
                .toList();
    }

    // CREATE FACULTY
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public FacultyView createFaculty(
            @Valid @RequestBody CreateFacultyRequest request
    ) {

        String email = request.email().trim().toLowerCase();

        if (users.existsByEmailIgnoreCase(email)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "This email is already registered."
            );
        }

        AppUser faculty = new AppUser();

        faculty.setFullName(request.fullName().trim());
        faculty.setEmail(email);
        faculty.setPassword(encoder.encode(request.password()));
        faculty.setPhone(request.phone());
        faculty.setRole(Role.FACULTY);

        return toView(users.save(faculty));
    }

    // UPDATE FACULTY
    @PutMapping("/{id}")
    public FacultyView updateFaculty(
            @PathVariable Long id,
            @Valid @RequestBody UpdateFacultyRequest request
    ) {

        AppUser faculty = users.findById(id)
                .filter(u -> u.getRole() == Role.FACULTY)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Faculty account not found."
                ));

        String email = request.email().trim().toLowerCase();

        users.findByEmailIgnoreCase(email)
                .filter(u -> !u.getId().equals(id))
                .ifPresent(u -> {
                    throw new ResponseStatusException(
                            HttpStatus.CONFLICT,
                            "This email is already registered."
                    );
                });

        faculty.setFullName(request.fullName().trim());
        faculty.setEmail(email);
        faculty.setPhone(request.phone());

        return toView(users.save(faculty));
    }

    // DELETE FACULTY
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteFaculty(@PathVariable Long id) {

        AppUser faculty = users.findById(id)
                .filter(u -> u.getRole() == Role.FACULTY)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Faculty account not found."
                ));

        users.delete(faculty);
    }

    private FacultyView toView(AppUser user) {

        return new FacultyView(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole().name()
        );
    }
}
