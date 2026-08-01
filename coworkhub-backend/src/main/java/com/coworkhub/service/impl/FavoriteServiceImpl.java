package com.coworkhub.service.impl;

import com.coworkhub.dto.response.WorkspaceResponse;
import com.coworkhub.entity.Favorite;
import com.coworkhub.entity.User;
import com.coworkhub.entity.Workspace;
import com.coworkhub.exception.BadRequestException;
import com.coworkhub.exception.ResourceNotFoundException;
import com.coworkhub.mapper.EntityMapper;
import com.coworkhub.repository.FavoriteRepository;
import com.coworkhub.repository.UserRepository;
import com.coworkhub.repository.WorkspaceRepository;
import com.coworkhub.service.FavoriteService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Slf4j
public class FavoriteServiceImpl implements FavoriteService {

    @Autowired
    private FavoriteRepository favoriteRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private WorkspaceRepository workspaceRepository;

    @Autowired
    private EntityMapper entityMapper;

    @Override
    @Transactional
    public void addFavorite(Long workspaceId, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + userId));

        Workspace w = workspaceRepository.findById(workspaceId)
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found with ID: " + workspaceId));

        if (favoriteRepository.existsByUserAndWorkspace(user, w)) {
            throw new BadRequestException("Workspace already added to favorites");
        }

        Favorite fav = Favorite.builder()
                .user(user)
                .workspace(w)
                .build();

        favoriteRepository.save(fav);
        log.info("Workspace ID: {} added to favorites of user ID: {}", workspaceId, userId);
    }

    @Override
    @Transactional
    public void removeFavorite(Long workspaceId, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + userId));

        Workspace w = workspaceRepository.findById(workspaceId)
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found with ID: " + workspaceId));

        if (!favoriteRepository.existsByUserAndWorkspace(user, w)) {
            throw new BadRequestException("Workspace is not in favorites");
        }

        favoriteRepository.deleteByUserAndWorkspace(user, w);
        log.info("Workspace ID: {} removed from favorites of user ID: {}", workspaceId, userId);
    }

    @Override
    public List<WorkspaceResponse> getUserFavorites(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + userId));

        List<Favorite> favorites = favoriteRepository.findByUser(user);
        return favorites.stream().map(f -> entityMapper.toWorkspaceResponse(f.getWorkspace(), true)).collect(Collectors.toList());
    }

    @Override
    public boolean isFavorite(Long workspaceId, Long userId) {
        if (userId == null) return false;
        User user = userRepository.findById(userId).orElse(null);
        Workspace w = workspaceRepository.findById(workspaceId).orElse(null);
        if (user == null || w == null) return false;

        return favoriteRepository.existsByUserAndWorkspace(user, w);
    }
}
