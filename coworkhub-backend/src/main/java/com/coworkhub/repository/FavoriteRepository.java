package com.coworkhub.repository;

import com.coworkhub.entity.Favorite;
import com.coworkhub.entity.User;
import com.coworkhub.entity.Workspace;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FavoriteRepository extends JpaRepository<Favorite, Long> {
    List<Favorite> findByUser(User user);
    Optional<Favorite> findByUserAndWorkspace(User user, Workspace workspace);
    boolean existsByUserAndWorkspace(User user, Workspace workspace);
    void deleteByUserAndWorkspace(User user, Workspace workspace);
}
