package com.coworkhub.service.impl;

import com.coworkhub.dto.request.ReviewRequest;
import com.coworkhub.dto.response.ReviewResponse;
import com.coworkhub.entity.Review;
import com.coworkhub.entity.User;
import com.coworkhub.entity.Workspace;
import com.coworkhub.exception.BadRequestException;
import com.coworkhub.exception.ResourceNotFoundException;
import com.coworkhub.exception.UnauthorizedException;
import com.coworkhub.mapper.EntityMapper;
import com.coworkhub.repository.ReviewRepository;
import com.coworkhub.repository.UserRepository;
import com.coworkhub.repository.WorkspaceRepository;
import com.coworkhub.service.ReviewService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Slf4j
public class ReviewServiceImpl implements ReviewService {

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private WorkspaceRepository workspaceRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EntityMapper entityMapper;

    @Override
    @Transactional
    public ReviewResponse createReview(ReviewRequest request, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + userId));

        Workspace w = workspaceRepository.findById(request.getWorkspaceId())
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found with ID: " + request.getWorkspaceId()));

        if (reviewRepository.existsByUserAndWorkspace(user, w)) {
            throw new BadRequestException("You have already reviewed this workspace");
        }

        Review r = Review.builder()
                .user(user)
                .workspace(w)
                .rating(request.getRating())
                .comment(request.getComment())
                .helpful(false)
                .build();

        Review saved = reviewRepository.save(r);
        log.info("Review created with ID: {}", saved.getId());

        // Update average rating and total reviews of the workspace
        updateWorkspaceRatingInfo(w);

        return entityMapper.toReviewResponse(saved);
    }

    @Override
    @Transactional
    public ReviewResponse updateReview(Long id, ReviewRequest request, Long userId) {
        Review r = reviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found with ID: " + id));

        if (!r.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You are not authorized to update this review");
        }

        r.setRating(request.getRating());
        r.setComment(request.getComment());
        Review updated = reviewRepository.save(r);
        log.info("Review updated with ID: {}", id);

        // Update average rating of workspace
        updateWorkspaceRatingInfo(r.getWorkspace());

        return entityMapper.toReviewResponse(updated);
    }

    @Override
    @Transactional
    public void deleteReview(Long id, Long userId) {
        Review r = reviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found with ID: " + id));

        User user = userRepository.findById(userId).orElseThrow();
        boolean isAdmin = user.getRoles().stream().anyMatch(role -> role.getName().name().equals("ROLE_ADMIN"));

        if (!r.getUser().getId().equals(userId) && !isAdmin) {
            throw new UnauthorizedException("You are not authorized to delete this review");
        }

        Workspace w = r.getWorkspace();
        reviewRepository.delete(r);
        log.info("Review deleted with ID: {}", id);

        // Update rating
        updateWorkspaceRatingInfo(w);
    }

    @Override
    public Page<ReviewResponse> getReviewsByWorkspace(Long workspaceId, Pageable pageable) {
        Workspace w = workspaceRepository.findById(workspaceId)
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found with ID: " + workspaceId));
        return reviewRepository.findByWorkspaceOrderByCreatedAtDesc(w, pageable).map(entityMapper::toReviewResponse);
    }

    @Override
    public boolean canUserReview(Long workspaceId, Long userId) {
        User user = userRepository.findById(userId).orElse(null);
        Workspace w = workspaceRepository.findById(workspaceId).orElse(null);
        if (user == null || w == null) return false;

        return !reviewRepository.existsByUserAndWorkspace(user, w);
    }

    private void updateWorkspaceRatingInfo(Workspace w) {
        Double avg = reviewRepository.calculateAverageRating(w.getId());
        long count = reviewRepository.countByWorkspaceId(w.getId());
        w.setAverageRating(avg != null ? avg : 0.0);
        w.setTotalReviews((int) count);
        workspaceRepository.save(w);
    }
}
