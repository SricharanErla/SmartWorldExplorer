package com.travelapp.repository;

import com.travelapp.model.Hotel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HotelRepository extends JpaRepository<Hotel, Long> {
    List<Hotel> findByDestinationId(Long destinationId);
    List<Hotel> findByDestinationIdOrderByRatingDesc(Long destinationId);
}