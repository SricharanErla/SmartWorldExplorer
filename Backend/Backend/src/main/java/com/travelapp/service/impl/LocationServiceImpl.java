package com.travelapp.service.impl;

import com.travelapp.model.Location;
import com.travelapp.repository.LocationRepository;
import com.travelapp.service.LocationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LocationServiceImpl implements LocationService {

    private final LocationRepository locationRepository;

    @Override
    public List<Location> getAllLocations() {
        return locationRepository.findAll();
    }

    @Override
    public Location getLocationById(Long id) {
        return locationRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Location not found: " + id));
    }

    @Override
    public Location createLocation(Location location) {
        return locationRepository.save(location);
    }

    @Override
    public Location updateLocation(Long id, Location location) {
        Location existing = getLocationById(id);
        existing.setName(location.getName());
        existing.setDescription(location.getDescription());
        existing.setLatitude(location.getLatitude());
        existing.setLongitude(location.getLongitude());
        existing.setCountry(location.getCountry());
        existing.setCity(location.getCity());
        existing.setCategory(location.getCategory());
        return locationRepository.save(existing);
    }

    @Override
    public void deleteLocation(Long id) {
        Location existing = getLocationById(id);
        locationRepository.delete(existing);
    }

    @Override
    public List<Location> getNearby(double lat, double lon, double radiusKm) {
        return locationRepository.findNearby(lat, lon, radiusKm);
    }
}
