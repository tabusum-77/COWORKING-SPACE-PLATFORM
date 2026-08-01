package com.coworkhub.dto.response;

import com.coworkhub.entity.WorkspaceCategory;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
public class WorkspaceResponse {
    private Long id;
    private String name;
    private String description;
    private String address;
    private String city;
    private String state;
    private String country;
    private Double latitude;
    private Double longitude;
    private WorkspaceCategory category;
    private Integer capacity;
    private BigDecimal pricePerHour;
    private BigDecimal pricePerDay;
    private List<String> images;
    private List<String> amenities;
    private Double averageRating;
    private Integer totalReviews;
    private boolean active;
    private boolean isFavorite;
}
