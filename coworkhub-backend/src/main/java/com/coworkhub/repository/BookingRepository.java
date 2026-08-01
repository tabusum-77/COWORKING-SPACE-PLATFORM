package com.coworkhub.repository;

import com.coworkhub.entity.Booking;
import com.coworkhub.entity.BookingStatus;
import com.coworkhub.entity.User;
import com.coworkhub.entity.Workspace;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    Page<Booking> findByUserOrderByCreatedAtDesc(User user, Pageable pageable);
    Page<Booking> findByWorkspaceOrderByCreatedAtDesc(Workspace workspace, Pageable pageable);
    List<Booking> findByUserAndStatus(User user, BookingStatus status);
    Page<Booking> findAllByOrderByCreatedAtDesc(Pageable pageable);

    @Query("SELECT b FROM Booking b WHERE b.workspace.id = :workspaceId AND " +
           "b.status NOT IN ('CANCELLED', 'REJECTED') AND " +
           "b.startDate <= :endDate AND b.endDate >= :startDate")
    List<Booking> findConflictingBookings(
        @Param("workspaceId") Long workspaceId,
        @Param("startDate") LocalDate startDate,
        @Param("endDate") LocalDate endDate
    );

    long countByStatus(BookingStatus status);

    @Query("SELECT COUNT(b) FROM Booking b WHERE b.user.id = :userId")
    long countByUserId(@Param("userId") Long userId);

    @Query("SELECT COUNT(b) FROM Booking b WHERE b.user.id = :userId AND b.status = 'CONFIRMED' AND b.startDate >= CURRENT_DATE")
    long countUpcomingByUserId(@Param("userId") Long userId);

    @Query("SELECT COUNT(b) FROM Booking b WHERE b.user.id = :userId AND b.status = 'COMPLETED'")
    long countCompletedByUserId(@Param("userId") Long userId);

    @Query("SELECT COALESCE(SUM(b.totalPrice), 0) FROM Booking b WHERE b.user.id = :userId AND b.paymentStatus = 'PAID'")
    java.math.BigDecimal sumSpentByUserId(@Param("userId") Long userId);

    @Query("SELECT COUNT(b) FROM Booking b WHERE CAST(b.createdAt AS LocalDate) = CURRENT_DATE")
    long countTodayBookings();
}
