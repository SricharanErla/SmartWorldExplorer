package com.travelapp.repository;

import com.travelapp.model.Location;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface LocationRepository extends JpaRepository<Location, Long> {

    List<Location> findByCountryIgnoreCase(String country);

    List<Location> findByCategoryIgnoreCase(String category);

    List<Location> findByNameContainingIgnoreCase(String name);

    /**
     * Haversine formula – returns all locations within {@code radiusKm} kilometres
     * of the given decimal-degree coordinates.
     */
    @Query("""
            SELECT l FROM Location l
            WHERE (6371 * acos(
                      cos(radians(:lat)) * cos(radians(l.latitude))
                    * cos(radians(l.longitude) - radians(:lon))
                    + sin(radians(:lat)) * sin(radians(l.latitude))
                  )) < :radiusKm
            """)
    List<Location> findNearby(
            @Param("lat") double lat,
            @Param("lon") double lon,
            @Param("radiusKm") double radiusKm
    );
}
