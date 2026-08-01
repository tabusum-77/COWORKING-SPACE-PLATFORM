package com.coworkhub.service;

import com.coworkhub.dto.request.WorkspaceRequest;
import com.coworkhub.dto.response.WorkspaceResponse;
import com.coworkhub.entity.WorkspaceCategory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.math.BigDecimal;
import java.util.List;

public interface WorkspaceService {
    WorkspaceResponse createWorkspace(WorkspaceRequest request, Long userId);
    WorkspaceResponse updateWorkspace(Long id, WorkspaceRequest request);
    void deleteWorkspace(Long id);
    WorkspaceResponse getWorkspaceById(Long id, Long currentUserId);
    Page<WorkspaceResponse> searchWorkspaces(
            String keyword,
            WorkspaceCategory category,
            String city,
            BigDecimal minPrice,
            BigDecimal maxPrice,
            Integer minCapacity,
            Long currentUserId,
            Pageable pageable
    );
    List<WorkspaceResponse> getFeaturedWorkspaces(Long currentUserId);
    List<WorkspaceResponse> getWorkspacesByCategory(WorkspaceCategory category, Long currentUserId);
    List<WorkspaceResponse> getRecommendations(Long currentUserId);
}
