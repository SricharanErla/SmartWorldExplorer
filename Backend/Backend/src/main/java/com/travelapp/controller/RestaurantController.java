package com.travelapp.controller;

import com.travelapp.model.Restaurant;
import com.travelapp.service.RestaurantService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/restaurants")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class RestaurantController {

    private final RestaurantService restaurantService;

    @GetMapping("/destination/{destinationId}")
    public ResponseEntity<List<Restaurant>> getRestaurantsByDestination(@PathVariable Long destinationId) {
        return ResponseEntity.ok(restaurantService.getRestaurantsByDestination(destinationId));
    }

    @PostMapping
    public ResponseEntity<Restaurant> addRestaurant(@RequestBody Restaurant restaurant) {
        return ResponseEntity.ok(restaurantService.addRestaurant(restaurant));
    }
}
