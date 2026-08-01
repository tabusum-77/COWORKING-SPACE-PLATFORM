package com.coworkhub.service;

import com.coworkhub.dto.request.BookingRequest;
import com.coworkhub.dto.response.BookingResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.time.LocalDate;

public interface BookingService {
    BookingResponse createBooking(BookingRequest request, Long userId);
    BookingResponse cancelBooking(Long id, Long userId);
    BookingResponse approveBooking(Long id);
    BookingResponse rejectBooking(Long id);
    BookingResponse holdBooking(Long id);
    BookingResponse getBookingById(Long id, Long userId);
    Page<BookingResponse> getUserBookings(Long userId, Pageable pageable);
    Page<BookingResponse> getWorkspaceBookings(Long workspaceId, Pageable pageable);
    Page<BookingResponse> getAllBookings(Pageable pageable);
    boolean checkAvailability(Long workspaceId, LocalDate startDate, LocalDate endDate);
    void deleteBooking(Long id);
}
