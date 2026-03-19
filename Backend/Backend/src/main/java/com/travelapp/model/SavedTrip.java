package com.travelapp.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "saved_trips")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SavedTrip {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "trip_id", nullable = false)
    private Trip trip;
}
