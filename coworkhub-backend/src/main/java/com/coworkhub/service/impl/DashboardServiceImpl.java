package com.coworkhub.service.impl;

import com.coworkhub.dto.response.BookingResponse;
import com.coworkhub.dto.response.DashboardStatsResponse;
import com.coworkhub.entity.Booking;
import com.coworkhub.entity.BookingStatus;
import com.coworkhub.mapper.EntityMapper;
import com.coworkhub.repository.*;
import com.coworkhub.service.DashboardService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.format.TextStyle;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Slf4j
public class DashboardServiceImpl implements DashboardService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private WorkspaceRepository workspaceRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private EntityMapper entityMapper;

    @Override
    public DashboardStatsResponse getAdminStats() {
        long totalUsers = userRepository.count();
        long totalWorkspaces = workspaceRepository.countByActiveTrue();
        long totalBookings = bookingRepository.count();
        long pendingBookings = bookingRepository.countByStatus(BookingStatus.PENDING);
        long acceptedBookings = bookingRepository.countByStatus(BookingStatus.CONFIRMED);
        long rejectedBookings = bookingRepository.countByStatus(BookingStatus.REJECTED);
        long holdBookings = bookingRepository.countByStatus(BookingStatus.HOLD);
        long todayBookings = bookingRepository.countTodayBookings();
        double averageRating = workspaceRepository.getAverageRatingOfActive();
        BigDecimal totalRevenue = paymentRepository.getTotalRevenue();
        if (totalRevenue == null) totalRevenue = BigDecimal.ZERO;

        List<Booking> recent = bookingRepository.findAll(
                PageRequest.of(0, 5, Sort.by(Sort.Direction.DESC, "createdAt"))).getContent();

        List<BookingResponse> recentResponses = recent.stream()
                .map(entityMapper::toBookingResponse)
                .collect(Collectors.toList());

        // Construct dynamic mock monthly revenue chart data
        List<Map<String, Object>> monthlyRevenue = new ArrayList<>();
        LocalDate now = LocalDate.now();
        for (int i = 5; i >= 0; i--) {
            LocalDate d = now.minusMonths(i);
            String monthName = d.getMonth().getDisplayName(TextStyle.SHORT, Locale.ENGLISH);
            
            BigDecimal rev = paymentRepository.sumAmountByDateRange(
                    d.withDayOfMonth(1).atStartOfDay(),
                    d.withDayOfMonth(d.lengthOfMonth()).atTime(23, 59, 59));
            if (rev == null) rev = BigDecimal.ZERO;

            Map<String, Object> data = new HashMap<>();
            data.put("month", monthName);
            data.put("revenue", rev);
            monthlyRevenue.add(data);
        }

        // Construct workspace category booking breakdown
        List<Map<String, Object>> categoryBookings = new ArrayList<>();
        Map<String, Integer> counts = new HashMap<>();
        bookingRepository.findAll().forEach(b -> {
            String cat = b.getWorkspace().getCategory().name();
            counts.put(cat, counts.getOrDefault(cat, 0) + 1);
        });

        counts.forEach((cat, count) -> {
            Map<String, Object> item = new HashMap<>();
            item.put("category", cat);
            item.put("value", count);
            categoryBookings.add(item);
        });

        return DashboardStatsResponse.builder()
                .totalUsers(totalUsers)
                .totalWorkspaces(totalWorkspaces)
                .totalBookings(totalBookings)
                .pendingBookings(pendingBookings)
                .acceptedBookings(acceptedBookings)
                .rejectedBookings(rejectedBookings)
                .holdBookings(holdBookings)
                .todayBookings(todayBookings)
                .totalRevenue(totalRevenue)
                .averageRating(averageRating)
                .recentBookings(recentResponses)
                .monthlyRevenue(monthlyRevenue)
                .categoryBookings(categoryBookings)
                .build();
    }
}
