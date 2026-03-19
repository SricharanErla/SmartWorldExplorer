package com.travelapp.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Represents a physical place or point of interest on the map.
 * Stored with geographic coordinates for proximity queries.
 */
@Entity
@Table(name = "locations")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Location {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    /** Decimal degrees (-90 to 90) */
    @Column(nullable = false)
    private Double latitude;

    /** Decimal degrees (-180 to 180) */
    @Column(nullable = false)
    private Double longitude;

    @Column(length = 100)
    private String country;

    @Column(length = 100)
    private String city;

    /** E.g. NATURE, CULTURAL, ADVENTURE, URBAN, BEACH */
    @Column(length = 50)
    private String category;

    @Column(updatable = false)
    private LocalDateTime createdAt;

    @JsonIgnore
    @OneToMany(mappedBy = "location", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<Review> reviews = new ArrayList<>();

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
