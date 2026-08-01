package com.coworkhub.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "contact_requests")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ContactRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String fullName;

    private String companyName;

    @Column(nullable = false)
    private String businessEmail;

    private String phone;

    private String workspaceType;

    private Integer seats;

    private String city;

    private String area;

    private String budget;

    private String moveInDate;

    @Column(length = 1000)
    private String additionalRequirements;

    @Builder.Default
    private String status = "PENDING";

    @CreationTimestamp
    private LocalDateTime createdAt;
}
