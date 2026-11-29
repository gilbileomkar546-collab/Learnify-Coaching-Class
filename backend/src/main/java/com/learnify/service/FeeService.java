
package com.learnify.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.learnify.dto.Requests.FeeRequest;
import com.learnify.dto.Views.FeeView;
import com.learnify.entity.Admission;
import com.learnify.entity.AdmissionStatus;
import com.learnify.entity.AppUser;
import com.learnify.entity.FeeRecord;
import com.learnify.entity.Role;
import com.learnify.exception.ApiException;
import com.learnify.repository.AdmissionRepository;
import com.learnify.repository.FeeRecordRepository;
import com.learnify.repository.UserRepository;

@Service
public class FeeService {

    private final FeeRecordRepository fees;
    private final UserRepository users;
    private final AdmissionRepository admissions;

    public FeeService(
            FeeRecordRepository fees,
            UserRepository users,
            AdmissionRepository admissions
    ) {
        this.fees = fees;
        this.users = users;
        this.admissions = admissions;
    }

    // ADD PAYMENT
    @Transactional
    public FeeView add(FeeRequest r) {

        AppUser student = users.findById(r.studentId())
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "Student not found."
                ));

        if (student.getRole() != Role.STUDENT) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Selected user is not a student."
            );
        }

        if (r.amount() == null
                || r.amount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Payment amount must be greater than zero."
            );
        }

        String reference = r.referenceNo();

        if (reference != null && !reference.isBlank()) {
            reference = reference.trim();

            if (fees.existsByReferenceNoIgnoreCase(reference)) {
                throw new ApiException(
                        HttpStatus.CONFLICT,
                        "This payment reference already exists."
                );
            }
        }

        Admission admission = null;

        if (r.admissionId() != null) {

            admission = admissions.findById(r.admissionId())
                    .orElseThrow(() -> new ApiException(
                            HttpStatus.NOT_FOUND,
                            "Admission not found."
                    ));

            if (!admission.getStudent().getId().equals(student.getId())) {
                throw new ApiException(
                        HttpStatus.BAD_REQUEST,
                        "The admission does not belong to this student."
                );
            }

            if (admission.getStatus() != AdmissionStatus.APPROVED) {
                throw new ApiException(
                        HttpStatus.BAD_REQUEST,
                        "Payment can only be recorded for an approved admission."
                );
            }

            BigDecimal totalFees = admission.getCourse().getFees();

            BigDecimal alreadyPaid = fees.sumByAdmission(admission.getId());

            if (alreadyPaid == null) {
                alreadyPaid = BigDecimal.ZERO;
            }

            BigDecimal newTotal = alreadyPaid.add(r.amount());

            if (newTotal.compareTo(totalFees) > 0) {
                throw new ApiException(
                        HttpStatus.CONFLICT,
                        "Payment exceeds the remaining course fees. Remaining amount: "
                                + totalFees.subtract(alreadyPaid)
                );
            }
        }

        FeeRecord payment = new FeeRecord();

        payment.setStudent(student);
        payment.setAdmission(admission);
        payment.setAmount(r.amount());
        payment.setPaymentMode(r.paymentMode().trim());
        payment.setReferenceNo(reference);
        payment.setRemarks(r.remarks());

        FeeRecord saved = fees.save(payment);

        if (admission != null) {

            BigDecimal paid = fees.sumByAdmission(admission.getId());

            if (paid == null) {
                paid = BigDecimal.ZERO;
            }

            if (paid.compareTo(admission.getCourse().getFees()) >= 0) {
                admission.setFeeStatus("PAID");
            } else if (paid.compareTo(BigDecimal.ZERO) > 0) {
                admission.setFeeStatus("PARTIAL");
            } else {
                admission.setFeeStatus("PENDING");
            }

            admissions.save(admission);
        }

        return view(saved);
    }

    // GET PAYMENT HISTORY BY STUDENT
    @Transactional(readOnly = true)
    public List<FeeView> byStudent(Long id, String viewerEmail) {

        AppUser viewer = users.findByEmailIgnoreCase(viewerEmail)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "User not found."
                ));

        if (viewer.getRole() == Role.STUDENT
                && !viewer.getId().equals(id)) {
            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    "Students can only view their own payment records."
            );
        }

        if (viewer.getRole() != Role.STUDENT
                && viewer.getRole() != Role.ADMIN
                && viewer.getRole() != Role.FACULTY) {
            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    "You are not allowed to view payment records."
            );
        }

        return fees.findByStudentIdOrderByPaidOnDesc(id)
                .stream()
                .map(this::view)
                .toList();
    }

    // GET ALL PAYMENT HISTORY
    @Transactional(readOnly = true)
    public List<FeeView> allPayments() {

        return fees.findAllByOrderByPaidOnDesc()
                .stream()
                .map(this::view)
                .toList();
    }

    // CONVERT ENTITY TO DTO
    private FeeView view(FeeRecord f) {

        return new FeeView(
                f.getId(),
                f.getStudent().getFullName(),
                f.getAmount(),
                f.getPaymentMode(),
                f.getReferenceNo(),
                f.getPaidOn(),
                f.getRemarks()
        );
    }
}
