package com.coworkhub.mapper;

import com.coworkhub.dto.response.*;
import com.coworkhub.entity.*;
import org.springframework.stereotype.Component;

import java.util.stream.Collectors;

@Component
public class EntityMapper {

    public UserResponse toUserResponse(User user) {
        if (user == null) return null;
        UserResponse res = new UserResponse();
        res.setId(user.getId());
        res.setFirstName(user.getFirstName());
        res.setLastName(user.getLastName());
        res.setEmail(user.getEmail());
        res.setPhone(user.getPhone());
        res.setAvatarUrl(user.getAvatarUrl());
        res.setBio(user.getBio());
        res.setAddress(user.getAddress());
        res.setCompany(user.getCompany());
        res.setOccupation(user.getOccupation());
        res.setActive(user.isActive());
        res.setEmailVerified(user.isEmailVerified());
        res.setRoles(user.getRoles().stream().map(r -> r.getName().name()).collect(Collectors.toSet()));
        res.setCreatedAt(user.getCreatedAt());
        return res;
    }

    public WorkspaceResponse toWorkspaceResponse(Workspace w, boolean isFavorite) {
        if (w == null) return null;
        WorkspaceResponse res = new WorkspaceResponse();
        res.setId(w.getId());
        res.setName(w.getName());
        res.setDescription(w.getDescription());
        res.setAddress(w.getAddress());
        res.setCity(w.getCity());
        res.setState(w.getState());
        res.setCountry(w.getCountry());
        res.setLatitude(w.getLatitude());
        res.setLongitude(w.getLongitude());
        res.setCategory(w.getCategory());
        res.setCapacity(w.getCapacity());
        res.setPricePerHour(w.getPricePerHour());
        res.setPricePerDay(w.getPricePerDay());
        res.setImages(w.getImages());
        res.setAmenities(w.getAmenities());
        res.setAverageRating(w.getAverageRating());
        res.setTotalReviews(w.getTotalReviews());
        res.setActive(w.isActive());
        res.setFavorite(isFavorite);
        return res;
    }

    public BookingResponse toBookingResponse(Booking b) {
        if (b == null) return null;
        BookingResponse res = new BookingResponse();
        res.setId(b.getId());
        if (b.getUser() != null) {
            res.setUserId(b.getUser().getId());
            res.setUserEmail(b.getUser().getEmail());
            res.setUserFirstName(b.getUser().getFirstName());
            res.setUserLastName(b.getUser().getLastName());
        }
        if (b.getWorkspace() != null) {
            res.setWorkspaceId(b.getWorkspace().getId());
            res.setWorkspaceName(b.getWorkspace().getName());
            res.setWorkspaceCity(b.getWorkspace().getCity());
            res.setWorkspaceAddress(b.getWorkspace().getAddress());
            if (!b.getWorkspace().getImages().isEmpty()) {
                res.setWorkspaceImageUrl(b.getWorkspace().getImages().get(0));
            }
        }
        res.setStartDate(b.getStartDate());
        res.setEndDate(b.getEndDate());
        res.setStartTime(b.getStartTime());
        res.setEndTime(b.getEndTime());
        res.setSeats(b.getSeats());
        res.setStatus(b.getStatus());
        res.setTotalPrice(b.getTotalPrice());
        res.setNotes(b.getNotes());
        res.setPaymentStatus(b.getPaymentStatus());
        res.setCreatedAt(b.getCreatedAt());
        return res;
    }

    public PaymentResponse toPaymentResponse(Payment p) {
        if (p == null) return null;
        PaymentResponse res = new PaymentResponse();
        res.setId(p.getId());
        if (p.getBooking() != null) {
            res.setBookingId(p.getBooking().getId());
            if (p.getBooking().getWorkspace() != null) {
                res.setWorkspaceName(p.getBooking().getWorkspace().getName());
            }
        }
        res.setAmount(p.getAmount());
        res.setPaymentMethod(p.getPaymentMethod());
        res.setTransactionId(p.getTransactionId());
        res.setCurrency(p.getCurrency());
        res.setStatus(p.getStatus());
        res.setPaidAt(p.getPaidAt());
        res.setCreatedAt(p.getCreatedAt());
        return res;
    }

    public ReviewResponse toReviewResponse(Review r) {
        if (r == null) return null;
        ReviewResponse res = new ReviewResponse();
        res.setId(r.getId());
        if (r.getUser() != null) {
            res.setUserId(r.getUser().getId());
            res.setUserFirstName(r.getUser().getFirstName());
            res.setUserLastName(r.getUser().getLastName());
            res.setUserAvatarUrl(r.getUser().getAvatarUrl());
        }
        if (r.getWorkspace() != null) {
            res.setWorkspaceId(r.getWorkspace().getId());
            res.setWorkspaceName(r.getWorkspace().getName());
        }
        res.setRating(r.getRating());
        res.setComment(r.getComment());
        res.setHelpful(r.isHelpful());
        res.setCreatedAt(r.getCreatedAt());
        return res;
    }

    public NotificationResponse toNotificationResponse(Notification n) {
        if (n == null) return null;
        NotificationResponse res = new NotificationResponse();
        res.setId(n.getId());
        if (n.getUser() != null) {
            res.setUserId(n.getUser().getId());
        }
        res.setTitle(n.getTitle());
        res.setMessage(n.getMessage());
        res.setType(n.getType());
        res.setRead(n.isRead());
        res.setCreatedAt(n.getCreatedAt());
        return res;
    }
}
