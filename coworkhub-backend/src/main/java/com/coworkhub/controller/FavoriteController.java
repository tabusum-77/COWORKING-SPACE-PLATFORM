package com.coworkhub.controller;

import com.coworkhub.dto.response.ApiResponse;
import com.coworkhub.dto.response.WorkspaceResponse;
import com.coworkhub.security.UserDetailsImpl;
import com.coworkhub.service.FavoriteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/favorites")
public class FavoriteController {

    @Autowired
    private FavoriteService favoriteService;

    @PostMapping("/{workspaceId}")
    public ResponseEntity<ApiResponse<String>> addFavorite(
            @PathVariable Long workspaceId,
            @AuthenticationPrincipal UserDetailsImpl userDetails
    ) {
        favoriteService.addFavorite(workspaceId, userDetails.getId());
        return ResponseEntity.ok(ApiResponse.<String>builder()
                .success(true)
                .message("Workspace added to favorites")
                .build());
    }

    @DeleteMapping("/{workspaceId}")
    public ResponseEntity<ApiResponse<String>> removeFavorite(
            @PathVariable Long workspaceId,
            @AuthenticationPrincipal UserDetailsImpl userDetails
    ) {
        favoriteService.removeFavorite(workspaceId, userDetails.getId());
        return ResponseEntity.ok(ApiResponse.<String>builder()
                .success(true)
                .message("Workspace removed from favorites")
                .build());
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<WorkspaceResponse>>> getUserFavorites(@AuthenticationPrincipal UserDetailsImpl userDetails) {
        List<WorkspaceResponse> favorites = favoriteService.getUserFavorites(userDetails.getId());
        return ResponseEntity.ok(ApiResponse.<List<WorkspaceResponse>>builder()
                .success(true)
                .message("User favorites retrieved")
                .data(favorites)
                .build());
    }
}
