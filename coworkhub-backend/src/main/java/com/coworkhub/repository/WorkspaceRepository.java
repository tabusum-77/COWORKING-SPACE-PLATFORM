package com.coworkhub.repository;

import com.coworkhub.entity.Workspace;
import com.coworkhub.entity.WorkspaceCategory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;

public interface WorkspaceRepository extends JpaRepository<Workspace, Long> {

    @Query("SELECT w FROM Workspace w WHERE w.active = true AND " +
           "(:keyword IS NULL OR LOWER(w.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(w.description) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(w.city) LIKE LOWER(CONCAT('%', :keyword, '%'))) AND " +
           "(:category IS NULL OR w.category = :category) AND " +
           "(:city IS NULL OR LOWER(w.city) LIKE LOWER(CONCAT('%', :city, '%'))) AND " +
           "(:minPrice IS NULL OR w.pricePerHour >= :minPrice) AND " +
           "(:maxPrice IS NULL OR w.pricePerHour <= :maxPrice) AND " +
           "(:minCapacity IS NULL OR w.capacity >= :minCapacity)")
    Page<Workspace> searchWorkspaces(
        @Param("keyword") String keyword,
        @Param("category") WorkspaceCategory category,
        @Param("city") String city,
        @Param("minPrice") BigDecimal minPrice,
        @Param("maxPrice") BigDecimal maxPrice,
        @Param("minCapacity") Integer minCapacity,
        Pageable pageable
    );

    List<Workspace> findByActiveTrueOrderByAverageRatingDesc(Pageable pageable);
    List<Workspace> findByCategoryAndActiveTrue(WorkspaceCategory category);
    long countByActiveTrue();

    @Query("SELECT COALESCE(AVG(w.averageRating), 0.0) FROM Workspace w WHERE w.active = true")
    double getAverageRatingOfActive();
}
