package com.coworkhub.service.impl;

import com.coworkhub.dto.request.LoginRequest;
import com.coworkhub.dto.request.RegisterRequest;
import com.coworkhub.dto.response.AuthResponse;
import com.coworkhub.entity.*;
import com.coworkhub.exception.BadRequestException;
import com.coworkhub.exception.ResourceNotFoundException;
import com.coworkhub.exception.UnauthorizedException;
import com.coworkhub.repository.RoleRepository;
import com.coworkhub.repository.UserRepository;
import com.coworkhub.security.JwtUtils;
import com.coworkhub.security.UserDetailsImpl;
import com.coworkhub.service.AuthService;
import com.coworkhub.service.NotificationService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.HashSet;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@Slf4j
public class AuthServiceImpl implements AuthService {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtils jwtUtils;

    @Autowired
    private NotificationService notificationService;

    @Override
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email is already in use");
        }

        Role userRole = roleRepository.findByName(RoleName.ROLE_USER)
                .orElseThrow(() -> new ResourceNotFoundException("Error: Role ROLE_USER not found."));

        User user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .roles(new HashSet<>(Collections.singletonList(userRole)))
                .avatarUrl("https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150")
                .active(true)
                .emailVerified(false)
                .build();

        User savedUser = userRepository.save(user);
        log.info("Registered user with ID: {}", savedUser.getId());

        notificationService.createNotification(savedUser, "Welcome to Alpha SpaceX!", 
                "We are thrilled to have you here. Browse premium workspaces and make your first booking today!", 
                NotificationType.WELCOME);

        // Auto login after registration
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);

        return AuthResponse.builder()
                .token(jwt)
                .userId(savedUser.getId())
                .email(savedUser.getEmail())
                .roles(savedUser.getRoles().stream().map(r -> r.getName().name()).collect(Collectors.toSet()))
                .firstName(savedUser.getFirstName())
                .lastName(savedUser.getLastName())
                .avatarUrl(savedUser.getAvatarUrl())
                .build();
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        log.info("Attempting authentication for email: {} with selected role: {}", request.getEmail(), request.getRole());

        // 1. Validate User Existence
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> {
                    log.warn("Authentication failed: User account not found for email: {}", request.getEmail());
                    return new ResourceNotFoundException("User account not found.");
                });

        // 2. Validate Password Correctness
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            log.warn("Authentication failed: Incorrect password for email: {}", request.getEmail());
            throw new UnauthorizedException("Incorrect email or password.");
        }

        // 3. Validate Account Active Status
        if (!user.isActive()) {
            log.warn("Authentication failed: Account suspended for email: {}", request.getEmail());
            throw new UnauthorizedException("Your account has been suspended. Please contact support.");
        }

        // 4. Validate Selected Role Matches Database User Role
        if (request.getRole() != null && !request.getRole().trim().isEmpty()) {
            String selectedRoleStr = request.getRole().trim().toUpperCase();
            String targetRoleName = selectedRoleStr.startsWith("ROLE_") ? selectedRoleStr : "ROLE_" + selectedRoleStr;

            boolean hasRole = user.getRoles().stream()
                    .anyMatch(r -> r.getName().name().equalsIgnoreCase(targetRoleName));

            if (!hasRole) {
                log.warn("Authentication failed: Access denied for email: {}. Selected role '{}' does not match user roles: {}",
                        request.getEmail(), selectedRoleStr, user.getRoles().stream().map(r -> r.getName().name()).collect(Collectors.joining(", ")));
                throw new UnauthorizedException("Access denied. This account is not registered for the selected role.");
            }
        }

        // 5. Spring Security Authentication & JWT Token Generation
        Authentication authentication;
        try {
            authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
        } catch (Exception ex) {
            log.error("AuthenticationManager failed for email: {}: {}", request.getEmail(), ex.getMessage());
            throw new UnauthorizedException("Incorrect email or password.");
        }

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);

        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        Set<String> roles = userDetails.getAuthorities().stream()
                .map(item -> item.getAuthority())
                .collect(Collectors.toSet());

        log.info("Authentication successful for email: {} with assigned roles: {}", request.getEmail(), roles);

        return AuthResponse.builder()
                .token(jwt)
                .userId(userDetails.getId())
                .email(userDetails.getEmail())
                .roles(roles)
                .firstName(userDetails.getFirstName())
                .lastName(userDetails.getLastName())
                .avatarUrl(userDetails.getAvatarUrl())
                .build();
    }

    @Override
    @Transactional
    public void forgotPassword(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
        
        log.info("Generating password reset request for user: {}", user.getEmail());
        
        notificationService.createNotification(user, "Password Reset Initiated", 
                "You requested a password reset. Please use the Reset Password screen with your registered email.", 
                NotificationType.SYSTEM);
    }

    @Override
    @Transactional
    public void resetPassword(String email, String newPassword) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        log.info("Reset password for user: {}", user.getEmail());

        notificationService.createNotification(user, "Password Updated Successfully", 
                "Your Alpha SpaceX account password has been reset successfully. You can now login with your new password.", 
                NotificationType.SYSTEM);
    }
}
