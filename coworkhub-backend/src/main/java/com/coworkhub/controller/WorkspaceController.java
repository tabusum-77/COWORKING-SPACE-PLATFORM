package com.coworkhub.controller;

import com.coworkhub.dto.request.WorkspaceRequest;
import com.coworkhub.dto.response.ApiResponse;
import com.coworkhub.dto.response.WorkspaceResponse;
import com.coworkhub.entity.WorkspaceCategory;
import com.coworkhub.security.UserDetailsImpl;
import com.coworkhub.service.WorkspaceService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/workspaces")
public class WorkspaceController {

    @Autowired
    private WorkspaceService workspaceService;

    @GetMapping
    public ResponseEntity<ApiResponse<Page<WorkspaceResponse>>> searchWorkspaces(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) WorkspaceCategory category,
            @RequestParam(required = false) String city,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(required = false) Integer minCapacity,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "name") String sortBy,
            @RequestParam(defaultValue = "asc") String direction,
            @AuthenticationPrincipal UserDetailsImpl userDetails
    ) {
        Sort sort = Sort.by(Sort.Direction.fromString(direction), sortBy);
        Pageable pageable = PageRequest.of(page, size, sort);
        Long userId = userDetails != null ? userDetails.getId() : null;

        Page<WorkspaceResponse> response = workspaceService.searchWorkspaces(
                keyword, category, city, minPrice, maxPrice, minCapacity, userId, pageable);

        return ResponseEntity.ok(ApiResponse.<Page<WorkspaceResponse>>builder()
                .success(true)
                .message("Workspaces retrieved successfully")
                .data(response)
                .build());
    }

    @GetMapping("/featured")
    public ResponseEntity<ApiResponse<List<WorkspaceResponse>>> getFeatured(@AuthenticationPrincipal UserDetailsImpl userDetails) {
        Long userId = userDetails != null ? userDetails.getId() : null;
        List<WorkspaceResponse> list = workspaceService.getFeaturedWorkspaces(userId);
        return ResponseEntity.ok(ApiResponse.<List<WorkspaceResponse>>builder()
                .success(true)
                .message("Featured workspaces retrieved")
                .data(list)
                .build());
    }

    @GetMapping("/recommendations")
    public ResponseEntity<ApiResponse<List<WorkspaceResponse>>> getRecommendations(@AuthenticationPrincipal UserDetailsImpl userDetails) {
        Long userId = userDetails != null ? userDetails.getId() : null;
        List<WorkspaceResponse> list = workspaceService.getRecommendations(userId);
        return ResponseEntity.ok(ApiResponse.<List<WorkspaceResponse>>builder()
                .success(true)
                .message("Recommended workspaces retrieved successfully")
                .data(list)
                .build());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<WorkspaceResponse>> getById(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetailsImpl userDetails
    ) {
        Long userId = userDetails != null ? userDetails.getId() : null;
        WorkspaceResponse res = workspaceService.getWorkspaceById(id, userId);
        return ResponseEntity.ok(ApiResponse.<WorkspaceResponse>builder()
                .success(true)
                .message("Workspace retrieved")
                .data(res)
                .build());
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<WorkspaceResponse>> createWorkspace(
            @Valid @RequestBody WorkspaceRequest request,
            @AuthenticationPrincipal UserDetailsImpl userDetails
    ) {
        WorkspaceResponse response = workspaceService.createWorkspace(request, userDetails.getId());
        return ResponseEntity.ok(ApiResponse.<WorkspaceResponse>builder()
                .success(true)
                .message("Workspace created successfully")
                .data(response)
                .build());
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<WorkspaceResponse>> updateWorkspace(
            @PathVariable Long id,
            @Valid @RequestBody WorkspaceRequest request
    ) {
        WorkspaceResponse response = workspaceService.updateWorkspace(id, request);
        return ResponseEntity.ok(ApiResponse.<WorkspaceResponse>builder()
                .success(true)
                .message("Workspace updated successfully")
                .data(response)
                .build());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<String>> deleteWorkspace(@PathVariable Long id) {
        workspaceService.deleteWorkspace(id);
        return ResponseEntity.ok(ApiResponse.<String>builder()
                .success(true)
                .message("Workspace deleted successfully")
                .build());
    }
}
