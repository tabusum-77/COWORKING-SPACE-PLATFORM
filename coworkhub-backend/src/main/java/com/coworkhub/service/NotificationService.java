package com.coworkhub.service;

import com.coworkhub.dto.response.NotificationResponse;
import com.coworkhub.entity.NotificationType;
import com.coworkhub.entity.User;

import java.util.List;

public interface NotificationService {
    NotificationResponse createNotification(User user, String title, String message, NotificationType type);
    List<NotificationResponse> getUserNotifications(Long userId);
    void markAsRead(Long notificationId, Long userId);
    void markAllAsRead(Long userId);
    long getUnreadCount(Long userId);
}
