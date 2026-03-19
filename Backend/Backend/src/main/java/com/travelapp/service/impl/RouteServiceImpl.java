package com.travelapp.service.impl;

import com.travelapp.model.Route;
import com.travelapp.model.Trip;
import com.travelapp.service.RouteService;
import org.springframework.stereotype.Service;

@Service
public class RouteServiceImpl implements RouteService {

    @Override
    public Route calculateRoute(Double startLat, Double startLng, Double endLat, Double endLng, Trip trip) {
        // In a real application, make HTTP call to Google Maps Directions API here.
        // Mocking the route for intelligent travel planner
        Route route = new Route();
        route.setStartLat(startLat);
        route.setStartLng(startLng);
        route.setEndLat(endLat);
        route.setEndLng(endLng);
        
        route.setDistance(15.5); // Mocked km
        route.setDuration(45); // Mocked minutes
        route.setTrip(trip);
        
        return route;
    }
}
