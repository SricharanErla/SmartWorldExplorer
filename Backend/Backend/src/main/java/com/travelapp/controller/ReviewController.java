package com.travelapp.controller;

import com.travelapp.model.Review;
import com.travelapp.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @GetMapping
    public ResponseEntity<List<Review>> getAll() {
        return ResponseEntity.ok(reviewService.getAllReviews());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Review> getById(@PathVariable Long id) {
        return ResponseEntity.ok(reviewService.getReviewById(id));
    }

    @PostMapping
    public ResponseEntity<Review> create(
            @RequestParam Long userId,
            @RequestBody Review review
    ) {
        return ResponseEntity.ok(reviewService.createReview(userId, review));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Review> update(
            @PathVariable Long id,
            @RequestBody Review review
    ) {
        return ResponseEntity.ok(reviewService.updateReview(id, review));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        reviewService.deleteReview(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Review>> byUser(@PathVariable Long userId) {
        return ResponseEntity.ok(reviewService.getReviewsByUser(userId));
    }

    @GetMapping("/destination/{destinationId}")
    public ResponseEntity<List<Review>> byDestination(@PathVariable Long destinationId) {
        return ResponseEntity.ok(reviewService.getReviewsByDestination(destinationId));
    }

    @GetMapping("/hotel/{hotelId}")
    public ResponseEntity<List<Review>> byHotel(@PathVariable Long hotelId) {
        return ResponseEntity.ok(reviewService.getReviewsByHotel(hotelId));
    }

    @GetMapping("/restaurant/{restaurantId}")
    public ResponseEntity<List<Review>> byRestaurant(@PathVariable Long restaurantId) {
        return ResponseEntity.ok(reviewService.getReviewsByRestaurant(restaurantId));
    }

    @GetMapping("/trip/{tripId}")
    public ResponseEntity<List<Review>> byTrip(@PathVariable Long tripId) {
        return ResponseEntity.ok(reviewService.getReviewsByTrip(tripId));
    }
}
