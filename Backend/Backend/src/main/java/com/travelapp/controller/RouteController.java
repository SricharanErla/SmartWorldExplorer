package com.travelapp.controller;

import com.travelapp.dto.GoogleMapsRouteResponse;
import com.travelapp.dto.LocationSearchResult;
import com.travelapp.dto.RouteRequest;
import com.travelapp.model.Route;
import com.travelapp.service.GoogleMapsService;
import com.travelapp.service.RouteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/routes")
@RequiredArgsConstructor
public class RouteController {

    private final RouteService routeService;
    private final GoogleMapsService googleMapsService;

    @GetMapping
    public ResponseEntity<List<Route>> getAll() {
        return ResponseEntity.ok(routeService.getAllRoutes());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Route> getById(@PathVariable Long id) {
        return ResponseEntity.ok(routeService.getRouteById(id));
    }

    @PostMapping
    public ResponseEntity<Route> create(@Valid @RequestBody RouteRequest request) {
        return ResponseEntity.ok(routeService.createRoute(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Route> update(@PathVariable Long id, @Valid @RequestBody RouteRequest request) {
        return ResponseEntity.ok(routeService.updateRoute(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        routeService.deleteRoute(id);
        return ResponseEntity.noContent().build();
    }

    // ── Google Maps integration ──────────────────────────────────────────────

    /**
     * Plan a route between two places.
     * GET /api/routes/plan?origin=New+York&destination=Boston&mode=driving
     */
    @GetMapping("/plan")
    public ResponseEntity<GoogleMapsRouteResponse> plan(
            @RequestParam String origin,
            @RequestParam String destination,
            @RequestParam(defaultValue = "driving") String mode
    ) {
        return ResponseEntity.ok(googleMapsService.planRoute(origin, destination, mode));
    }

    /**
     * Search for a location by name or address.
     * GET /api/routes/location/search?query=Eiffel+Tower
     */
    @GetMapping("/location/search")
    public ResponseEntity<List<LocationSearchResult>> searchLocation(@RequestParam String query) {
        return ResponseEntity.ok(googleMapsService.searchLocation(query));
    }
}
