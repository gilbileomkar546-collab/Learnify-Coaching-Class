
package com.learnify.controller;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.learnify.entity.AdmissionStatus;
import com.learnify.repository.AdmissionRepository;
import com.learnify.repository.FeeRecordRepository;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private final AdmissionRepository admissions;
    private final FeeRecordRepository fees;

    public ReportController(
            AdmissionRepository admissions,
            FeeRecordRepository fees
    ) {
        this.admissions = admissions;
        this.fees = fees;
    }

    // GET REPORT SUMMARY
    @GetMapping("/summary")
    public Map<String, Object> getReportSummary() {

        BigDecimal totalFees = fees.sumAmount();

        if (totalFees == null) {
            totalFees = BigDecimal.ZERO;
        }

        Map<String, Long> admissionStatus = new LinkedHashMap<>();

        for (AdmissionStatus status : AdmissionStatus.values()) {
            admissionStatus.put(
                status.name(),
                admissions.countByStatus(status)
            );
        }

        Map<String, Object> report = new LinkedHashMap<>();

        report.put("totalApplications", admissions.count());
        report.put("admissionStatus", admissionStatus);
        report.put("totalPayments", fees.count());
        report.put("feesCollected", totalFees);

        return report;
    }
}
