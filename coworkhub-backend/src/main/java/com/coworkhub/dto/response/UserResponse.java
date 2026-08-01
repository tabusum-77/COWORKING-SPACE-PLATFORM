package com.coworkhub.dto.response;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.Set;

@Data
public class UserResponse {
    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private String avatarUrl;
    private String bio;
    private String address;
    private String company;
    private String occupation;
    private boolean active;
    private boolean emailVerified;
    private Set<String> roles;
    private LocalDateTime createdAt;
}
