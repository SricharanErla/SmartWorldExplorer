package com.travelapp.service;

import com.travelapp.dto.GoogleMapsRouteResponse;
import com.travelapp.dto.LocationSearchResult;

import java.util.List;

public interface GoogleMapsService {

    /**
     * Fetches a route between two places using the Google Maps Directions API.
     *
     * @param origin      address or "lat,lng" of the starting point
     * @param destination address or "lat,lng" of the ending point
     * @param mode        travel mode: driving | walking | bicycling | transit
     */
    GoogleMapsRouteResponse planRoute(String origin, String destination, String mode);

    /**
     * Geocodes a free-text query using the Google Maps Geocoding API.
     *
     * @param query place name or address to search for
     */
    List<LocationSearchResult> searchLocation(String query);
}
