package com.learnify.controller;
import com.learnify.dto.Requests.AdmissionRequest; import com.learnify.dto.Views.AdmissionView; import com.learnify.service.AdmissionService; import com.learnify.repository.UserRepository; import com.learnify.entity.Role; import org.springframework.http.HttpStatus; import com.learnify.exception.ApiException; import jakarta.validation.Valid; import org.springframework.security.core.Authentication; import org.springframework.web.bind.annotation.*; import java.util.List;
@RestController @RequestMapping("/api/admissions") public class AdmissionController {private final AdmissionService service;private final UserRepository users;public AdmissionController(AdmissionService s,UserRepository u){service=s;users=u;}
 @PostMapping public AdmissionView apply(Authentication auth,@Valid @RequestBody AdmissionRequest r){var user=users.findByEmailIgnoreCase(auth.getName()).orElseThrow();if(user.getRole()!=Role.STUDENT)throw new ApiException(HttpStatus.FORBIDDEN,"Only student accounts can submit admission applications.");return service.apply(auth.getName(),r);}
 @GetMapping public List<AdmissionView> all(Authentication auth){boolean elevated=auth.getAuthorities().stream().anyMatch(a->a.getAuthority().equals("ROLE_ADMIN")||a.getAuthority().equals("ROLE_FACULTY"));return service.list(auth.getName(),elevated);}
 @PutMapping("/{id}/approve") public AdmissionView approve(@PathVariable Long id){return service.approve(id);}
 @PutMapping("/{id}/reject") public AdmissionView reject(@PathVariable Long id){return service.reject(id);}
 @PutMapping("/{id}/assign-batch") public AdmissionView assign(@PathVariable Long id,@RequestParam Long batchId){return service.assignBatch(id,batchId);}
}
