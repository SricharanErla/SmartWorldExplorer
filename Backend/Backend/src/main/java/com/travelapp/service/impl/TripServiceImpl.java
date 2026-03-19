package com.travelapp.service.impl;

import com.travelapp.model.Trip;
import com.travelapp.repository.TripRepository;
import com.travelapp.service.TripService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TripServiceImpl implements TripService {

    private final TripRepository tripRepository;

    @Override
    public Trip createTrip(Trip trip) {
        return tripRepository.save(trip);
    }

    @Override
    public Trip getTripById(Long id) {
        return tripRepository.findById(id).orElse(null);
    }

    @Override
    public List<Trip> getUserTrips(Long userId) {
        return tripRepository.findByUserIdOrderByStartDateDesc(userId);
    }
}