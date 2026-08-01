package com.coworkhub.service.impl;

import com.coworkhub.dto.request.WorkspaceRequest;
import com.coworkhub.dto.response.WorkspaceResponse;
import com.coworkhub.entity.*;
import com.coworkhub.exception.ResourceNotFoundException;
import com.coworkhub.mapper.EntityMapper;
import com.coworkhub.repository.FavoriteRepository;
import com.coworkhub.repository.UserRepository;
import com.coworkhub.repository.WorkspaceRepository;
import com.coworkhub.service.WorkspaceService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Slf4j
public class WorkspaceServiceImpl implements WorkspaceService {

    @Autowired
    private WorkspaceRepository workspaceRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FavoriteRepository favoriteRepository;

    @Autowired
    private EntityMapper entityMapper;

    @Override
    @Transactional
    public WorkspaceResponse createWorkspace(WorkspaceRequest request, Long userId) {
        User owner = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + userId));

        Workspace w = Workspace.builder()
                .name(request.getName())
                .description(request.getDescription())
                .address(request.getAddress())
                .city(request.getCity())
                .state(request.getState())
                .country(request.getCountry())
                .latitude(request.getLatitude())
                .longitude(request.getLongitude())
                .category(request.getCategory())
                .capacity(request.getCapacity())
                .pricePerHour(request.getPricePerHour())
                .pricePerDay(request.getPricePerDay())
                .images(request.getImages() != null ? request.getImages() : new ArrayList<>())
                .amenities(request.getAmenities() != null ? request.getAmenities() : new ArrayList<>())
                .owner(owner)
                .active(request.isActive())
                .build();

        Workspace saved = workspaceRepository.save(w);
        log.info("Workspace created with ID: {}", saved.getId());
        return entityMapper.toWorkspaceResponse(saved, false);
    }

    @Override
    @Transactional
    public WorkspaceResponse updateWorkspace(Long id, WorkspaceRequest request) {
        Workspace w = workspaceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found with ID: " + id));

        w.setName(request.getName());
        w.setDescription(request.getDescription());
        w.setAddress(request.getAddress());
        w.setCity(request.getCity());
        w.setState(request.getState());
        w.setCountry(request.getCountry());
        w.setLatitude(request.getLatitude());
        w.setLongitude(request.getLongitude());
        w.setCategory(request.getCategory());
        w.setCapacity(request.getCapacity());
        w.setPricePerHour(request.getPricePerHour());
        w.setPricePerDay(request.getPricePerDay());
        if (request.getImages() != null) {
            w.getImages().clear();
            w.getImages().addAll(request.getImages());
        }
        if (request.getAmenities() != null) {
            w.getAmenities().clear();
            w.getAmenities().addAll(request.getAmenities());
        }
        w.setActive(request.isActive());

        Workspace updated = workspaceRepository.save(w);
        log.info("Workspace updated with ID: {}", updated.getId());
        return entityMapper.toWorkspaceResponse(updated, false);
    }

    @Override
    @Transactional
    public void deleteWorkspace(Long id) {
        if (!workspaceRepository.existsById(id)) {
            throw new ResourceNotFoundException("Workspace not found with ID: " + id);
        }
        workspaceRepository.deleteById(id);
        log.info("Workspace deleted with ID: {}", id);
    }

    @Override
    public WorkspaceResponse getWorkspaceById(Long id, Long currentUserId) {
        Workspace w = workspaceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found with ID: " + id));

        boolean isFav = false;
        if (currentUserId != null) {
            User user = userRepository.findById(currentUserId).orElse(null);
            if (user != null) {
                isFav = favoriteRepository.existsByUserAndWorkspace(user, w);
            }
        }
        return entityMapper.toWorkspaceResponse(w, isFav);
    }

    @Override
    public Page<WorkspaceResponse> searchWorkspaces(
            String keyword,
            WorkspaceCategory category,
            String city,
            BigDecimal minPrice,
            BigDecimal maxPrice,
            Integer minCapacity,
            Long currentUserId,
            Pageable pageable
    ) {
        Page<Workspace> page = workspaceRepository.searchWorkspaces(
                keyword, category, city, minPrice, maxPrice, minCapacity, pageable);

        User user = currentUserId != null ? userRepository.findById(currentUserId).orElse(null) : null;

        return page.map(w -> {
            boolean isFav = user != null && favoriteRepository.existsByUserAndWorkspace(user, w);
            return entityMapper.toWorkspaceResponse(w, isFav);
        });
    }

    @Override
    public List<WorkspaceResponse> getFeaturedWorkspaces(Long currentUserId) {
        Pageable limit = PageRequest.of(0, 6);
        List<Workspace> workspaces = workspaceRepository.findByActiveTrueOrderByAverageRatingDesc(limit);
        User user = currentUserId != null ? userRepository.findById(currentUserId).orElse(null) : null;

        return workspaces.stream().map(w -> {
            boolean isFav = user != null && favoriteRepository.existsByUserAndWorkspace(user, w);
            return entityMapper.toWorkspaceResponse(w, isFav);
        }).collect(Collectors.toList());
    }

    @Override
    public List<WorkspaceResponse> getWorkspacesByCategory(WorkspaceCategory category, Long currentUserId) {
        List<Workspace> workspaces = workspaceRepository.findByCategoryAndActiveTrue(category);
        User user = currentUserId != null ? userRepository.findById(currentUserId).orElse(null) : null;

        return workspaces.stream().map(w -> {
            boolean isFav = user != null && favoriteRepository.existsByUserAndWorkspace(user, w);
            return entityMapper.toWorkspaceResponse(w, isFav);
        }).collect(Collectors.toList());
    }

    @Override
    public List<WorkspaceResponse> getRecommendations(Long currentUserId) {
        User user = currentUserId != null ? userRepository.findById(currentUserId).orElse(null) : null;
        List<Workspace> recommended = new ArrayList<>();

        if (user != null) {
            List<Favorite> favs = favoriteRepository.findByUser(user);
            if (!favs.isEmpty()) {
                List<WorkspaceCategory> categories = favs.stream()
                        .map(f -> f.getWorkspace().getCategory())
                        .distinct()
                        .collect(Collectors.toList());

                for (WorkspaceCategory cat : categories) {
                    List<Workspace> spaces = workspaceRepository.findByCategoryAndActiveTrue(cat);
                    for (Workspace w : spaces) {
                        boolean alreadyFav = favs.stream().anyMatch(f -> f.getWorkspace().getId().equals(w.getId()));
                        if (!alreadyFav && recommended.size() < 6 && !recommended.contains(w)) {
                            recommended.add(w);
                        }
                    }
                }
            }
        }

        if (recommended.size() < 3) {
            Pageable limit = PageRequest.of(0, 6);
            List<Workspace> topRated = workspaceRepository.findByActiveTrueOrderByAverageRatingDesc(limit);
            for (Workspace w : topRated) {
                if (recommended.size() < 6 && !recommended.contains(w)) {
                    recommended.add(w);
                }
            }
        }

        return recommended.stream().map(w -> {
            boolean isFav = user != null && favoriteRepository.existsByUserAndWorkspace(user, w);
            return entityMapper.toWorkspaceResponse(w, isFav);
        }).collect(Collectors.toList());
    }
}
