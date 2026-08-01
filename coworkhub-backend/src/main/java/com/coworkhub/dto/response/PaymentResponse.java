package com.coworkhub.dto.response;

import com.coworkhub.entity.PaymentStatus;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class PaymentResponse {
    private Long id;
    private Long bookingId;
    private String workspaceName;
    private BigDecimal amount;
    private String paymentMethod;
    private String transactionId;
    private String currency;
    private PaymentStatus status;
    private LocalDateTime paidAt;
    private LocalDateTime createdAt;
}
