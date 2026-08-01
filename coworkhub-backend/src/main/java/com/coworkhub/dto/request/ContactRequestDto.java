package com.coworkhub.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ContactRequestDto {

    @NotBlank(message = "Full name is required")
    private String fullName;

    private String companyName;

    @NotBlank(message = "Business email is required")
    @Email(message = "Invalid email format")
    private String businessEmail;

    private String phone;

    private String workspaceType;

    private Integer seats;

    private String city;

    private String area;

    private String budget;

    private String moveInDate;

    private String additionalRequirements;
}
