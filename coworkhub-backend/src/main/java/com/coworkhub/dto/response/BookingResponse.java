package com.coworkhub.dto.response;

import com.coworkhub.entity.BookingStatus;
import com.coworkhub.entity.PaymentStatus;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Data
public class BookingResponse {
    private Long id;
    private Long userId;
    private String userEmail;
    private String userFirstName;
    private String userLastName;
    private Long workspaceId;
    private String workspaceName;
    private String workspaceCity;
    private String workspaceAddress;
    private String workspaceImageUrl;
    private LocalDate startDate;
    private LocalDate endDate;
    private LocalTime startTime;
    private LocalTime endTime;
    private Integer seats;
    private BookingStatus status;
    private BigDecimal totalPrice;
    private String notes;
    private PaymentStatus paymentStatus;
    private LocalDateTime createdAt;
}
