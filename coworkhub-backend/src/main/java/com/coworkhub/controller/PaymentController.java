package com.coworkhub.controller;

import com.coworkhub.dto.request.PaymentRequest;
import com.coworkhub.dto.response.ApiResponse;
import com.coworkhub.dto.response.PaymentResponse;
import com.coworkhub.security.UserDetailsImpl;
import com.coworkhub.service.PaymentService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    @PostMapping
    public ResponseEntity<ApiResponse<PaymentResponse>> processPayment(
            @Valid @RequestBody PaymentRequest request,
            @AuthenticationPrincipal UserDetailsImpl userDetails
    ) {
        PaymentResponse response = paymentService.processPayment(request, userDetails.getId());
        return ResponseEntity.ok(ApiResponse.<PaymentResponse>builder()
                .success(true)
                .message("Payment processed successfully")
                .data(response)
                .build());
    }

    @GetMapping("/history")
    public ResponseEntity<ApiResponse<List<PaymentResponse>>> getHistory(@AuthenticationPrincipal UserDetailsImpl userDetails) {
        List<PaymentResponse> history = paymentService.getPaymentHistory(userDetails.getId());
        return ResponseEntity.ok(ApiResponse.<List<PaymentResponse>>builder()
                .success(true)
                .message("Payment history retrieved")
                .data(history)
                .build());
    }

    @GetMapping("/booking/{bookingId}")
    public ResponseEntity<ApiResponse<PaymentResponse>> getByBooking(
            @PathVariable Long bookingId,
            @AuthenticationPrincipal UserDetailsImpl userDetails
    ) {
        PaymentResponse response = paymentService.getPaymentByBooking(bookingId, userDetails.getId());
        return ResponseEntity.ok(ApiResponse.<PaymentResponse>builder()
                .success(true)
                .message("Payment details for booking retrieved")
                .data(response)
                .build());
    }
}
