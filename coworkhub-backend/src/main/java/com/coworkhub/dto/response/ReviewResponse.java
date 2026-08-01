package com.coworkhub.dto.response;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ReviewResponse {
    private Long id;
    private Long userId;
    private String userFirstName;
    private String userLastName;
    private String userAvatarUrl;
    private Long workspaceId;
    private String workspaceName;
    private Integer rating;
    private String comment;
    private boolean helpful;
    private LocalDateTime createdAt;
}
