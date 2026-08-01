package com.coworkhub.service.impl;

import com.coworkhub.dto.response.NotificationResponse;
import com.coworkhub.entity.Notification;
import com.coworkhub.entity.NotificationType;
import com.coworkhub.entity.User;
import com.coworkhub.exception.ResourceNotFoundException;
import com.coworkhub.exception.UnauthorizedException;
import com.coworkhub.mapper.EntityMapper;
import com.coworkhub.repository.NotificationRepository;
import com.coworkhub.repository.UserRepository;
import com.coworkhub.service.NotificationService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Slf4j
public class NotificationServiceImpl implements NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EntityMapper entityMapper;

    @Override
    @Transactional
    public NotificationResponse createNotification(User user, String title, String message, NotificationType type) {
        Notification notification = Notification.builder()
                .user(user)
                .title(title)
                .message(message)
                .type(type)
                .isRead(false)
                .build();

        Notification saved = notificationRepository.save(notification);
        log.info("Notification created for user ID: {} with title: {}", user.getId(), title);
        return entityMapper.toNotificationResponse(saved);
    }

    @Override
    public List<NotificationResponse> getUserNotifications(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + userId));

        List<Notification> list = notificationRepository.findByUserOrderByCreatedAtDesc(user);
        return list.stream().map(entityMapper::toNotificationResponse).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void markAsRead(Long notificationId, Long userId) {
        Notification n = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found with ID: " + notificationId));

        if (!n.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You are not authorized to access this notification");
        }

        n.setRead(true);
        notificationRepository.save(n);
        log.info("Notification ID: {} marked as read", notificationId);
    }

    @Override
    @Transactional
    public void markAllAsRead(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + userId));

        notificationRepository.markAllAsReadByUser(user);
        log.info("All notifications marked as read for user ID: {}", userId);
    }

    @Override
    public long getUnreadCount(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + userId));
        return notificationRepository.countByUserAndIsReadFalse(user);
    }
}
