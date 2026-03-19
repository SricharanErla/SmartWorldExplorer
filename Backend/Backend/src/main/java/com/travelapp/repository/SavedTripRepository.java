package com.travelapp.repository;

import com.travelapp.model.SavedTrip;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SavedTripRepository extends JpaRepository<SavedTrip, Long> {
    List<SavedTrip> findByUserId(Long userId);
    boolean existsByUserIdAndTripId(Long userId, Long tripId);
}
