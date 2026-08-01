package com.coworkhub.service;

import com.coworkhub.dto.request.PaymentRequest;
import com.coworkhub.dto.response.PaymentResponse;

import java.util.List;

public interface PaymentService {
    PaymentResponse processPayment(PaymentRequest request, Long userId);
    List<PaymentResponse> getPaymentHistory(Long userId);
    PaymentResponse getPaymentByBooking(Long bookingId, Long userId);
    PaymentResponse updatePaymentStatus(Long paymentId, String status);
    List<PaymentResponse> getAllPayments();
}
