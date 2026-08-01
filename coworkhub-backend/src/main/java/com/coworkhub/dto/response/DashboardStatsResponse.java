package com.coworkhub.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardStatsResponse {
    private long totalUsers;
    private long totalWorkspaces;
    private long totalBookings;
    private long pendingBookings;
    private long acceptedBookings;
    private long rejectedBookings;
    private long holdBookings;
    private long todayBookings;
    private BigDecimal totalRevenue;
    private double averageRating;
    private List<BookingResponse> recentBookings;
    private List<Map<String, Object>> monthlyRevenue;
    private List<Map<String, Object>> categoryBookings;
}
