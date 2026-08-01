package com.coworkhub.service;

import com.coworkhub.dto.response.WorkspaceResponse;

import java.util.List;

public interface FavoriteService {
    void addFavorite(Long workspaceId, Long userId);
    void removeFavorite(Long workspaceId, Long userId);
    List<WorkspaceResponse> getUserFavorites(Long userId);
    boolean isFavorite(Long workspaceId, Long userId);
}
