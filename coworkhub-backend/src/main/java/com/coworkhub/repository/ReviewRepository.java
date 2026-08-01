package com.coworkhub.repository;

import com.coworkhub.entity.Review;
import com.coworkhub.entity.User;
import com.coworkhub.entity.Workspace;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    Page<Review> findByWorkspaceOrderByCreatedAtDesc(Workspace workspace, Pageable pageable);
    List<Review> findByUser(User user);
    boolean existsByUserAndWorkspace(User user, Workspace workspace);

    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.workspace.id = :workspaceId")
    Double calculateAverageRating(@Param("workspaceId") Long workspaceId);

    @Query("SELECT COUNT(r) FROM Review r WHERE r.workspace.id = :workspaceId")
    long countByWorkspaceId(@Param("workspaceId") Long workspaceId);
}
