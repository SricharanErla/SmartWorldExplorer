package com.travelapp.service.impl;

import com.fasterxml.jackson.databind.JsonNode;
import com.travelapp.dto.GoogleMapsRouteResponse;
import com.travelapp.dto.LocationSearchResult;
import com.travelapp.service.GoogleMapsService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.util.UriComponentsBuilder;

import java.net.URI;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;

@Service
public class GoogleMapsServiceImpl implements GoogleMapsService {

    private static final String DIRECTIONS_URL = "https://maps.googleapis.com/maps/api/directions/json";
    private static final String GEOCODING_URL  = "https://maps.googleapis.com/maps/api/geocode/json";

    private static final Set<String> ALLOWED_MODES = Set.of("driving", "walking", "bicycling", "transit");

    @Value("${google.maps.api.key}")
    private String apiKey;

    private final RestClient restClient;

    public GoogleMapsServiceImpl() {
        this.restClient = RestClient.builder().build();
    }

    @Override
    public GoogleMapsRouteResponse planRoute(String origin, String destination, String mode) {
        String safeMode = ALLOWED_MODES.contains(mode) ? mode : "driving";

        URI uri = UriComponentsBuilder
                .fromUriString(DIRECTIONS_URL)
                .queryParam("origin", origin)
                .queryParam("destination", destination)
                .queryParam("mode", safeMode)
                .queryParam("key", apiKey)
                .build()
                .toUri();

        JsonNode body = fetchJson(uri);

        String status = body.path("status").asText();
        if (!"OK".equals(status)) {
            String errorMsg = body.path("error_message").asText();
            throw new IllegalArgumentException(
                    "Google Maps Directions error [" + status + "]" +
                    (errorMsg.isEmpty() ? ": no routes found between the given locations" : ": " + errorMsg)
            );
        }

        JsonNode route = body.path("routes").get(0);
        JsonNode leg   = route.path("legs").get(0);

        List<String> steps = new ArrayList<>();
        for (JsonNode step : leg.path("steps")) {
            String instruction = step.path("html_instructions").asText()
                    .replaceAll("<[^>]+>", " ")   // strip HTML tags
                    .replaceAll("\\s{2,}", " ")    // collapse extra spaces
                    .trim();
            if (!instruction.isEmpty()) {
                steps.add(instruction);
            }
        }

        return GoogleMapsRouteResponse.builder()
                .origin(leg.path("start_address").asText())
                .destination(leg.path("end_address").asText())
                .distanceText(leg.path("distance").path("text").asText())
                .distanceMeters(leg.path("distance").path("value").asLong())
                .durationText(leg.path("duration").path("text").asText())
                .durationSeconds(leg.path("duration").path("value").asLong())
                .travelMode(safeMode)
                .overviewPolyline(route.path("overview_polyline").path("points").asText())
                .steps(steps)
                .build();
    }

    @Override
    public List<LocationSearchResult> searchLocation(String query) {
        URI uri = UriComponentsBuilder
                .fromUriString(GEOCODING_URL)
                .queryParam("address", query)
                .queryParam("key", apiKey)
                .build()
                .toUri();

        JsonNode body = fetchJson(uri);

        String status = body.path("status").asText();
        if (!"OK".equals(status) && !"ZERO_RESULTS".equals(status)) {
            throw new IllegalArgumentException("Google Maps Geocoding error [" + status + "]");
        }

        List<LocationSearchResult> results = new ArrayList<>();
        for (JsonNode result : body.path("results")) {
            JsonNode location = result.path("geometry").path("location");
            results.add(LocationSearchResult.builder()
                    .formattedAddress(result.path("formatted_address").asText())
                    .latitude(location.path("lat").asDouble())
                    .longitude(location.path("lng").asDouble())
                    .placeId(result.path("place_id").asText())
                    .build());
        }
        return results;
    }

    private JsonNode fetchJson(URI uri) {
        try {
            return restClient.get()
                    .uri(uri)
                    .retrieve()
                    .body(JsonNode.class);
        } catch (RestClientException ex) {
            throw new IllegalStateException("Failed to reach Google Maps API: " + ex.getMessage(), ex);
        }
    }
}
