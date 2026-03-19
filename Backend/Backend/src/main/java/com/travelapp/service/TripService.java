package com.travelapp.service;

import com.travelapp.model.Trip;
import java.util.List;

public interface TripService {
    Trip createTrip(Trip trip);
    Trip getTripById(Long id);
    List<Trip> getUserTrips(Long userId);
}