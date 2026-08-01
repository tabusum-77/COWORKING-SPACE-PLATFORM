package com.coworkhub.service;

import com.coworkhub.dto.request.LoginRequest;
import com.coworkhub.dto.request.RegisterRequest;
import com.coworkhub.dto.response.AuthResponse;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
    void forgotPassword(String email);
    void resetPassword(String email, String newPassword);
}
