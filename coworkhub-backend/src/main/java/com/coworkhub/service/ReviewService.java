package com.coworkhub.service;

import com.coworkhub.dto.request.ReviewRequest;
import com.coworkhub.dto.response.ReviewResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ReviewService {
    ReviewResponse createReview(ReviewRequest request, Long userId);
    ReviewResponse updateReview(Long id, ReviewRequest request, Long userId);
    void deleteReview(Long id, Long userId);
    Page<ReviewResponse> getReviewsByWorkspace(Long workspaceId, Pageable pageable);
    boolean canUserReview(Long workspaceId, Long userId);
}
