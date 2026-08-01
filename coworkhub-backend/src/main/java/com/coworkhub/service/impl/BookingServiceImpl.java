package com.coworkhub.service.impl;

import com.coworkhub.dto.request.BookingRequest;
import com.coworkhub.dto.response.BookingResponse;
import com.coworkhub.entity.*;
import com.coworkhub.exception.BadRequestException;
import com.coworkhub.exception.ConflictException;
import com.coworkhub.exception.ResourceNotFoundException;
import com.coworkhub.exception.UnauthorizedException;
import com.coworkhub.mapper.EntityMapper;
import com.coworkhub.repository.BookingRepository;
import com.coworkhub.repository.CouponRepository;
import com.coworkhub.repository.UserRepository;
import com.coworkhub.repository.WorkspaceRepository;
import com.coworkhub.service.BookingService;
import com.coworkhub.service.NotificationService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@Slf4j
public class BookingServiceImpl implements BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private WorkspaceRepository workspaceRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CouponRepository couponRepository;

    @Autowired
    private NotificationService notificationService;

    @Autowired
    private EntityMapper entityMapper;

    @Override
    @Transactional
    public BookingResponse createBooking(BookingRequest request, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + userId));

        Workspace w = workspaceRepository.findById(request.getWorkspaceId())
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found with ID: " + request.getWorkspaceId()));

        if (!w.isActive()) {
            throw new BadRequestException("Workspace is currently inactive");
        }

        // Check availability/conflicts
        List<Booking> conflicts = bookingRepository.findConflictingBookings(
                w.getId(), request.getStartDate(), request.getEndDate());
        if (!conflicts.isEmpty()) {
            throw new ConflictException("Selected dates are not available. Please try another range.");
        }

        // Calculate total price based on days
        long days = ChronoUnit.DAYS.between(request.getStartDate(), request.getEndDate()) + 1;
        BigDecimal pricePerDay = w.getPricePerDay();
        BigDecimal total = pricePerDay.multiply(new BigDecimal(days)).multiply(new BigDecimal(request.getSeats()));

        // Apply promo code discount if provided
        if (request.getPromoCode() != null && !request.getPromoCode().trim().isEmpty()) {
            java.util.Optional<Coupon> couponOpt = couponRepository.findByCodeIgnoreCaseAndActiveTrue(request.getPromoCode().trim());
            if (couponOpt.isPresent()) {
                Coupon c = couponOpt.get();
                boolean isExpired = c.getExpiryDate() != null && c.getExpiryDate().isBefore(LocalDateTime.now());
                boolean isMinMet = c.getMinBookingAmount() == null || total.compareTo(c.getMinBookingAmount()) >= 0;
                if (!isExpired && isMinMet) {
                    BigDecimal discount = BigDecimal.ZERO;
                    if ("PERCENTAGE".equalsIgnoreCase(c.getDiscountType())) {
                        discount = total.multiply(c.getDiscountValue()).divide(new BigDecimal(100), 2, java.math.RoundingMode.HALF_UP);
                    } else if ("FLAT".equalsIgnoreCase(c.getDiscountType())) {
                        discount = c.getDiscountValue();
                    }
                    total = total.subtract(discount);
                    if (total.compareTo(BigDecimal.ZERO) < 0) {
                        total = BigDecimal.ZERO;
                    }
                }
            }
        }

        Booking b = Booking.builder()
                .user(user)
                .workspace(w)
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .startTime(request.getStartTime())
                .endTime(request.getEndTime())
                .seats(request.getSeats())
                .status(BookingStatus.PENDING)
                .totalPrice(total)
                .notes(request.getNotes())
                .paymentStatus(PaymentStatus.PENDING)
                .build();

        Booking saved = bookingRepository.save(b);
        log.info("Booking created with ID: {}", saved.getId());

        // Notify user
        notificationService.createNotification(user, "Booking Request Submitted", 
                "Your booking request for " + w.getName() + " has been received and is pending confirmation.", 
                NotificationType.BOOKING_CONFIRMED);

        return entityMapper.toBookingResponse(saved);
    }

    @Override
    @Transactional
    public BookingResponse cancelBooking(Long id, Long userId) {
        Booking b = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + id));

        User user = userRepository.findById(userId).orElseThrow();
        boolean isAdmin = user.getRoles().stream().anyMatch(r -> r.getName() == RoleName.ROLE_ADMIN);

        if (!b.getUser().getId().equals(userId) && !isAdmin) {
            throw new UnauthorizedException("You are not authorized to cancel this booking");
        }

        if (b.getStatus() == BookingStatus.CANCELLED || b.getStatus() == BookingStatus.COMPLETED) {
            throw new BadRequestException("Booking cannot be cancelled in its current state: " + b.getStatus());
        }

        b.setStatus(BookingStatus.CANCELLED);
        if (b.getPaymentStatus() == PaymentStatus.PAID) {
            b.setPaymentStatus(PaymentStatus.REFUNDED);
        }

        Booking updated = bookingRepository.save(b);
        log.info("Booking cancelled with ID: {}", id);

        notificationService.createNotification(b.getUser(), "Booking Cancelled", 
                "Your booking for " + b.getWorkspace().getName() + " has been successfully cancelled.", 
                NotificationType.BOOKING_CANCELLED);

        return entityMapper.toBookingResponse(updated);
    }

    @Override
    @Transactional
    public BookingResponse approveBooking(Long id) {
        Booking b = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + id));

        if (b.getStatus() != BookingStatus.PENDING && b.getStatus() != BookingStatus.HOLD) {
            throw new BadRequestException("Only pending or hold bookings can be approved");
        }

        b.setStatus(BookingStatus.CONFIRMED);
        Booking updated = bookingRepository.save(b);
        log.info("Booking approved with ID: {}", id);

        notificationService.createNotification(b.getUser(), "Booking Confirmed! 🎉", 
                "Your booking for " + b.getWorkspace().getName() + " has been confirmed by the administrator.", 
                NotificationType.BOOKING_CONFIRMED);

        return entityMapper.toBookingResponse(updated);
    }

    @Override
    @Transactional
    public BookingResponse rejectBooking(Long id) {
        Booking b = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + id));

        if (b.getStatus() != BookingStatus.PENDING && b.getStatus() != BookingStatus.HOLD) {
            throw new BadRequestException("Only pending or hold bookings can be rejected");
        }

        b.setStatus(BookingStatus.REJECTED);
        Booking updated = bookingRepository.save(b);
        log.info("Booking rejected with ID: {}", id);

        notificationService.createNotification(b.getUser(), "Booking Rejected", 
                "Your booking request for " + b.getWorkspace().getName() + " has been rejected.", 
                NotificationType.BOOKING_REJECTED);

        return entityMapper.toBookingResponse(updated);
    }

    @Override
    @Transactional
    public BookingResponse holdBooking(Long id) {
        Booking b = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + id));

        if (b.getStatus() != BookingStatus.PENDING) {
            throw new BadRequestException("Only pending bookings can be put on hold");
        }

        b.setStatus(BookingStatus.HOLD);
        Booking updated = bookingRepository.save(b);
        log.info("Booking put on hold with ID: {}", id);

        notificationService.createNotification(b.getUser(), "Booking Put on Hold ⏳", 
                "Your booking request for " + b.getWorkspace().getName() + " has been placed on hold.", 
                NotificationType.SYSTEM);

        return entityMapper.toBookingResponse(updated);
    }

    @Override
    public BookingResponse getBookingById(Long id, Long userId) {
        Booking b = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + id));

        User user = userRepository.findById(userId).orElseThrow();
        boolean isAdmin = user.getRoles().stream().anyMatch(r -> r.getName() == RoleName.ROLE_ADMIN);

        if (!b.getUser().getId().equals(userId) && !isAdmin) {
            throw new UnauthorizedException("You are not authorized to view this booking");
        }

        return entityMapper.toBookingResponse(b);
    }

    @Override
    public Page<BookingResponse> getUserBookings(Long userId, Pageable pageable) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + userId));
        return bookingRepository.findByUserOrderByCreatedAtDesc(user, pageable).map(entityMapper::toBookingResponse);
    }

    @Override
    public Page<BookingResponse> getWorkspaceBookings(Long workspaceId, Pageable pageable) {
        Workspace w = workspaceRepository.findById(workspaceId)
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found with ID: " + workspaceId));
        return bookingRepository.findByWorkspaceOrderByCreatedAtDesc(w, pageable).map(entityMapper::toBookingResponse);
    }

    @Override
    public Page<BookingResponse> getAllBookings(Pageable pageable) {
        return bookingRepository.findAllByOrderByCreatedAtDesc(pageable).map(entityMapper::toBookingResponse);
    }

    @Override
    public boolean checkAvailability(Long workspaceId, LocalDate startDate, LocalDate endDate) {
        List<Booking> conflicts = bookingRepository.findConflictingBookings(workspaceId, startDate, endDate);
        return conflicts.isEmpty();
    }

    @Override
    @Transactional
    public void deleteBooking(Long id) {
        Booking b = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + id));
        log.info("Admin deleting booking with ID: {}", id);
        
        notificationService.createNotification(b.getUser(), "Booking Deleted", 
                "Your booking for " + b.getWorkspace().getName() + " has been deleted by the administrator.", 
                NotificationType.SYSTEM);
        
        bookingRepository.delete(b);
    }
}
