
package com.learnify.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.learnify.dto.Views.StudentView;
import com.learnify.entity.AdmissionStatus;
import com.learnify.entity.AppUser;
import com.learnify.entity.Role;
import com.learnify.repository.AdmissionRepository;
import com.learnify.repository.UserRepository;
import com.learnify.service.FeeService;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final UserRepository users;
    private final FeeService fees;
    private final AdmissionRepository admissions;

    public StudentController(
            UserRepository users,
            FeeService fees,
            AdmissionRepository admissions
    ) {
        this.users = users;
        this.fees = fees;
        this.admissions = admissions;
    }

    private AppUser currentUser(Authentication auth) {
        return users.findByEmailIgnoreCase(auth.getName())
                .orElseThrow();
    }

    private AppUser checkAdmin(Authentication auth) {
        AppUser user = currentUser(auth);

        if (user.getRole() != Role.ADMIN) {
            throw new AccessDeniedException(
                    "Only Admin can edit or delete students."
            );
        }

        return user;
    }

    private AppUser findStudent(Long id) {
        AppUser student = users.findById(id)
                .orElseThrow(() ->
                        new org.springframework.web.server.ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Student not found."
                        )
                );

        if (student.getRole() != Role.STUDENT) {
            throw new AccessDeniedException(
                    "You can only manage student accounts."
            );
        }

        return student;
    }

    // ADMIN: ALL STUDENTS
    // FACULTY: APPROVED STUDENTS FROM ASSIGNED BATCHES ONLY
    @GetMapping
    public List<StudentView> all(Authentication auth) {

        AppUser loggedInUser = currentUser(auth);

        List<AppUser> studentList;

        if (loggedInUser.getRole() == Role.ADMIN) {

            studentList = users.findByRole(Role.STUDENT);

        } else if (loggedInUser.getRole() == Role.FACULTY) {

            studentList = admissions.findStudentsByFacultyAndStatus(
                    loggedInUser.getId(),
                    AdmissionStatus.APPROVED
            );

        } else {
            throw new AccessDeniedException(
                    "You cannot access the student list."
            );
        }

        return studentList.stream()
                .map(u -> new StudentView(
                        u.getId(),
                        u.getFullName(),
                        u.getEmail(),
                        u.getPhone(),
                        u.getRole().name()
                ))
                .toList();
    }

    // ONLY ADMIN CAN EDIT STUDENTS
    @PutMapping("/{id}")
    public ResponseEntity<?> updateStudent(
            @PathVariable Long id,
            @RequestBody Map<String, Object> request,
            Authentication auth
    ) {

        checkAdmin(auth);

        AppUser student = findStudent(id);

        String fullName = request.get("fullName") == null
                ? ""
                : request.get("fullName").toString().trim();

        String email = request.get("email") == null
                ? ""
                : request.get("email").toString().trim();

        String phone = request.get("phone") == null
                ? null
                : request.get("phone").toString().trim();

        if (fullName.isBlank() || email.isBlank()) {
            return ResponseEntity.badRequest().body(
                    Map.of("message", "Name and email are required.")
            );
        }

        if (fullName.length() > 100 || email.length() > 160) {
            return ResponseEntity.badRequest().body(
                    Map.of("message", "Name or email is too long.")
            );
        }

        if (phone != null && phone.isBlank()) {
            phone = null;
        }

        if (phone != null && phone.length() > 20) {
            return ResponseEntity.badRequest().body(
                    Map.of("message", "Phone number is too long.")
            );
        }

        var existingUser = users.findByEmailIgnoreCase(email);

        if (existingUser.isPresent()
                && !existingUser.get().getId().equals(id)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(
                    Map.of("message", "This email is already registered.")
            );
        }

        student.setFullName(fullName);
        student.setEmail(email);
        student.setPhone(phone);

        AppUser updatedStudent = users.save(student);

        return ResponseEntity.ok(
                new StudentView(
                        updatedStudent.getId(),
                        updatedStudent.getFullName(),
                        updatedStudent.getEmail(),
                        updatedStudent.getPhone(),
                        updatedStudent.getRole().name()
                )
        );
    }

    // ONLY ADMIN CAN DELETE STUDENTS
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteStudent(
            @PathVariable Long id,
            Authentication auth
    ) {

        checkAdmin(auth);

        AppUser student = findStudent(id);

        if (admissions.existsByStudentId(id)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(
                    Map.of(
                            "message",
                            "This student has admission records and cannot be deleted."
                    )
            );
        }

        users.delete(student);

        return ResponseEntity.ok(
                Map.of("message", "Student deleted successfully.")
        );
    }

    // ADMIN OR THE STUDENT CAN VIEW FEE RECORDS
    @GetMapping("/{id}/fees")
    public Object fees(
            @PathVariable Long id,
            Authentication auth
    ) {

        AppUser loggedInUser = currentUser(auth);

        boolean isAdmin = loggedInUser.getRole() == Role.ADMIN;

        boolean isOwnRecord =
                loggedInUser.getRole() == Role.STUDENT
                && loggedInUser.getId().equals(id);

        if (!isAdmin && !isOwnRecord) {
            throw new AccessDeniedException(
                    "You cannot access another student's fee records."
            );
        }

        return fees.byStudent(id, auth.getName());
    }
}
