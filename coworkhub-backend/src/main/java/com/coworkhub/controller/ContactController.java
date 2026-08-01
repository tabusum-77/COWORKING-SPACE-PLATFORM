package com.coworkhub.controller;

import com.coworkhub.dto.request.ContactRequestDto;
import com.coworkhub.dto.response.ApiResponse;
import com.coworkhub.entity.ContactRequest;
import com.coworkhub.repository.ContactRequestRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    @Autowired
    private ContactRequestRepository contactRequestRepository;

    @PostMapping
    public ResponseEntity<ApiResponse<ContactRequest>> submitEnquiry(@Valid @RequestBody ContactRequestDto dto) {
        ContactRequest cr = ContactRequest.builder()
                .fullName(dto.getFullName())
                .companyName(dto.getCompanyName())
                .businessEmail(dto.getBusinessEmail())
                .phone(dto.getPhone())
                .workspaceType(dto.getWorkspaceType())
                .seats(dto.getSeats())
                .city(dto.getCity())
                .area(dto.getArea())
                .budget(dto.getBudget())
                .moveInDate(dto.getMoveInDate())
                .additionalRequirements(dto.getAdditionalRequirements())
                .status("PENDING")
                .build();

        ContactRequest saved = contactRequestRepository.save(cr);

        return ResponseEntity.ok(ApiResponse.<ContactRequest>builder()
                .success(true)
                .message("Your callback enquiry has been submitted. A sales manager will reach out shortly!")
                .data(saved)
                .build());
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<ContactRequest>>> getAllEnquiries() {
        List<ContactRequest> list = contactRequestRepository.findAll();
        return ResponseEntity.ok(ApiResponse.<List<ContactRequest>>builder()
                .success(true)
                .message("Contact requests retrieved successfully")
                .data(list)
                .build());
    }

    @PutMapping("/admin/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<ContactRequest>> updateStatus(
            @PathVariable Long id,
            @RequestParam String status
    ) {
        ContactRequest cr = contactRequestRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Contact request not found"));
        cr.setStatus(status);
        ContactRequest updated = contactRequestRepository.save(cr);
        return ResponseEntity.ok(ApiResponse.<ContactRequest>builder()
                .success(true)
                .message("Status updated to " + status)
                .data(updated)
                .build());
    }

    @DeleteMapping("/admin/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<String>> deleteEnquiry(@PathVariable Long id) {
        contactRequestRepository.deleteById(id);
        return ResponseEntity.ok(ApiResponse.<String>builder()
                .success(true)
                .message("Enquiry deleted successfully")
                .data("Deleted ID: " + id)
                .build());
    }
}
