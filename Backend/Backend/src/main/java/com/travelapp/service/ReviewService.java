package com.travelapp.service;

import com.travelapp.model.Review;

import java.util.List;

public interface ReviewService {

    List<Review> getAllReviews();

    Review getReviewById(Long id);

    Review createReview(Long userId, Review review);

    Review updateReview(Long id, Review review);

    void deleteReview(Long id);

    List<Review> getReviewsByUser(Long userId);

    List<Review> getReviewsByDestination(Long destinationId);

    List<Review> getReviewsByHotel(Long hotelId);

    List<Review> getReviewsByRestaurant(Long restaurantId);

    List<Review> getReviewsByTrip(Long tripId);
}