package com.coworkhub.service;

import com.coworkhub.dto.request.ChangePasswordRequest;
import com.coworkhub.dto.request.UpdateProfileRequest;
import com.coworkhub.dto.response.UserResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface UserService {
    UserResponse getProfile(Long userId);
    UserResponse updateProfile(Long userId, UpdateProfileRequest request);
    UserResponse updateAvatar(Long userId, String avatarUrl);
    void changePassword(Long userId, ChangePasswordRequest request);
    Page<UserResponse> getAllUsers(String search, Pageable pageable);
    void deleteUser(Long userId);
    UserResponse toggleUserActive(Long userId);
}
