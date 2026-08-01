package com.coworkhub.dto.request;

import com.coworkhub.entity.WorkspaceCategory;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
public class WorkspaceRequest {
    @NotBlank(message = "Workspace name is required")
    private String name;

    @NotBlank(message = "Description is required")
    private String description;

    @NotBlank(message = "Address is required")
    private String address;

    @NotBlank(message = "City is required")
    private String city;

    private String state;

    @NotBlank(message = "Country is required")
    private String country;

    private Double latitude;
    private Double longitude;

    @NotNull(message = "Category is required")
    private WorkspaceCategory category;

    @NotNull(message = "Capacity is required")
    @Min(value = 1, message = "Capacity must be at least 1")
    private Integer capacity;

    @NotNull(message = "Price per hour is required")
    private BigDecimal pricePerHour;

    @NotNull(message = "Price per day is required")
    private BigDecimal pricePerDay;

    private List<String> images;
    private List<String> amenities;
    private boolean active = true;
}
