package com.travelapp.service;

import com.travelapp.model.Location;

import java.util.List;

public interface LocationService {

    List<Location> getAllLocations();

    Location getLocationById(Long id);

    Location createLocation(Location location);

    Location updateLocation(Long id, Location location);

    void deleteLocation(Long id);

    List<Location> getNearby(double lat, double lon, double radiusKm);
}
