package com.coworkhub.service.impl;

import com.coworkhub.dto.request.PaymentRequest;
import com.coworkhub.dto.response.PaymentResponse;
import com.coworkhub.entity.*;
import com.coworkhub.exception.BadRequestException;
import com.coworkhub.exception.ResourceNotFoundException;
import com.coworkhub.exception.UnauthorizedException;
import com.coworkhub.mapper.EntityMapper;
import com.coworkhub.repository.BookingRepository;
import com.coworkhub.repository.PaymentRepository;
import com.coworkhub.repository.UserRepository;
import com.coworkhub.service.NotificationService;
import com.coworkhub.service.PaymentService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Slf4j
public class PaymentServiceImpl implements PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private NotificationService notificationService;

    @Autowired
    private EntityMapper entityMapper;

    @Override
    @Transactional
    public PaymentResponse processPayment(PaymentRequest request, Long userId) {
        Booking booking = bookingRepository.findById(request.getBookingId())
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + request.getBookingId()));

        if (!booking.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You are not authorized to make payment for this booking");
        }

        if (booking.getPaymentStatus() == PaymentStatus.PAID) {
            throw new BadRequestException("Booking has already been paid for");
        }

        Payment payment = Payment.builder()
                .booking(booking)
                .amount(request.getAmount())
                .paymentMethod(request.getPaymentMethod())
                .transactionId(request.getTransactionId())
                .status(PaymentStatus.PAID)
                .paidAt(LocalDateTime.now())
                .build();

        Payment saved = paymentRepository.save(payment);

        // Update booking statuses
        booking.setPaymentStatus(PaymentStatus.PAID);
        booking.setStatus(BookingStatus.PENDING);
        bookingRepository.save(booking);

        log.info("Payment processed with ID: {} for booking ID: {}", saved.getId(), booking.getId());

        // Notify user
        notificationService.createNotification(booking.getUser(), "Payment Successful! 💳", 
                "Your payment of ₹" + request.getAmount() + " for booking ID " + booking.getId() + " was processed successfully.", 
                NotificationType.PAYMENT_SUCCESS);

        return entityMapper.toPaymentResponse(saved);
    }

    @Override
    public List<PaymentResponse> getPaymentHistory(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + userId));

        boolean isAdmin = user.getRoles().stream().anyMatch(role -> role.getName().name().equals("ROLE_ADMIN"));

        List<Payment> list;
        if (isAdmin) {
            list = paymentRepository.findAll();
        } else {
            // Find payments related to user's bookings
            list = paymentRepository.findAll().stream()
                    .filter(p -> p.getBooking().getUser().getId().equals(userId))
                    .collect(Collectors.toList());
        }

        return list.stream().map(entityMapper::toPaymentResponse).collect(Collectors.toList());
    }

    @Override
    public PaymentResponse getPaymentByBooking(Long bookingId, Long userId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + bookingId));

        User user = userRepository.findById(userId).orElseThrow();
        boolean isAdmin = user.getRoles().stream().anyMatch(role -> role.getName().name().equals("ROLE_ADMIN"));

        if (!booking.getUser().getId().equals(userId) && !isAdmin) {
            throw new UnauthorizedException("You are not authorized to view payment for this booking");
        }

        Payment payment = paymentRepository.findByBookingId(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Payment not found for booking ID: " + bookingId));

        return entityMapper.toPaymentResponse(payment);
    }

    @Override
    @Transactional
    public PaymentResponse updatePaymentStatus(Long paymentId, String status) {
        Payment payment = paymentRepository.findById(paymentId)
                .orElseThrow(() -> new ResourceNotFoundException("Payment not found with ID: " + paymentId));
        
        PaymentStatus newStatus = PaymentStatus.valueOf(status);
        payment.setStatus(newStatus);
        
        // Also update the booking's payment status
        Booking booking = payment.getBooking();
        booking.setPaymentStatus(newStatus);
        bookingRepository.save(booking);
        
        Payment updated = paymentRepository.save(payment);
        log.info("Admin updated payment {} status to {}", paymentId, status);
        
        String notifMessage = "Your payment of ₹" + payment.getAmount() + " status has been updated to " + status + ".";
        notificationService.createNotification(booking.getUser(), "Payment Status Updated", 
                notifMessage, NotificationType.SYSTEM);
        
        return entityMapper.toPaymentResponse(updated);
    }

    @Override
    public List<PaymentResponse> getAllPayments() {
        return paymentRepository.findAll().stream()
                .map(entityMapper::toPaymentResponse)
                .collect(Collectors.toList());
    }
}
