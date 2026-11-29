
package com.learnify.controller;

import java.math.BigDecimal;
import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.learnify.entity.AdmissionStatus;
import com.learnify.entity.Role;
import com.learnify.repository.AdmissionRepository;
import com.learnify.repository.BatchRepository;
import com.learnify.repository.CourseRepository;
import com.learnify.repository.FeeRecordRepository;
import com.learnify.repository.UserRepository;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final UserRepository users;
    private final CourseRepository courses;
    private final BatchRepository batches;
    private final AdmissionRepository admissions;
    private final FeeRecordRepository fees;

    public DashboardController(
            UserRepository users,
            CourseRepository courses,
            BatchRepository batches,
            AdmissionRepository admissions,
            FeeRecordRepository fees
    ) {
        this.users = users;
        this.courses = courses;
        this.batches = batches;
        this.admissions = admissions;
        this.fees = fees;
    }

    // GET DASHBOARD STATISTICS
    @GetMapping("/stats")
    public Map<String, Object> stats() {

        BigDecimal collected = fees.sumAmount();

        if (collected == null) {
            collected = BigDecimal.ZERO;
        }

        return Map.of(
                "totalStudents",
                users.findByRole(Role.STUDENT).size(),

                "activeCourses",
                courses.findByActiveTrueOrderByNameAsc().size(),

                "totalBatches",
                batches.countByActiveTrue(),

                "pendingAdmissions",
                admissions.countByStatus(AdmissionStatus.PENDING),

                "approvedAdmissions",
                admissions.countByStatus(AdmissionStatus.APPROVED),

                "totalApplications",
                admissions.count(),

                "feesCollected",
                collected
        );
    }
}
