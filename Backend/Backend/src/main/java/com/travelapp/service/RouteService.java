package com.travelapp.service;

import com.travelapp.model.Route;
import com.travelapp.model.Trip;

public interface RouteService {
    Route calculateRoute(Double startLat, Double startLng, Double endLat, Double endLng, Trip trip);
}
