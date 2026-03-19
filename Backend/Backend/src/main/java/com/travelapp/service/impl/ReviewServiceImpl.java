package com.travelapp.service.impl;

import com.travelapp.model.Review;
import com.travelapp.model.User;
import com.travelapp.repository.ReviewRepository;
import com.travelapp.repository.UserRepository;
import com.travelapp.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;

    @Override
    public List<Review> getAllReviews() {
        return reviewRepository.findAll();
    }

    @Override
    public Review getReviewById(Long id) {
        return reviewRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Review not found: " + id));
    }

    @Override
    public Review createReview(Long userId, Review review) {
        validateRating(review.getRating());
        validateReviewTarget(review);
        review.setUser(getUser(userId));
        return reviewRepository.save(review);
    }

    @Override
    public Review updateReview(Long id, Review review) {
        Review existing = getReviewById(id);
        validateRating(review.getRating());
        validateReviewTarget(review);

        existing.setRating(review.getRating());
        existing.setComment(review.getComment());
        existing.setLocation(review.getLocation());
        existing.setDestination(review.getDestination());
        existing.setHotel(review.getHotel());
        existing.setRestaurant(review.getRestaurant());
        existing.setTrip(review.getTrip());
        existing.setRoute(review.getRoute());

        return reviewRepository.save(existing);
    }

    @Override
    public void deleteReview(Long id) {
        reviewRepository.delete(getReviewById(id));
    }

    @Override
    public List<Review> getReviewsByUser(Long userId) {
        return reviewRepository.findByUserId(userId);
    }

    @Override
    public List<Review> getReviewsByDestination(Long destinationId) {
        return reviewRepository.findByDestinationId(destinationId);
    }

    @Override
    public List<Review> getReviewsByHotel(Long hotelId) {
        return reviewRepository.findByHotelId(hotelId);
    }

    @Override
    public List<Review> getReviewsByRestaurant(Long restaurantId) {
        return reviewRepository.findByRestaurantId(restaurantId);
    }

    @Override
    public List<Review> getReviewsByTrip(Long tripId) {
        return reviewRepository.findByTripId(tripId);
    }

    private User getUser(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + userId));
    }

    private void validateRating(Integer rating) {
        if (rating == null || rating < 1 || rating > 5) {
            throw new IllegalArgumentException("Review rating must be between 1 and 5");
        }
    }

    private void validateReviewTarget(Review review) {
        int targetCount = 0;
        targetCount += review.getLocation() != null ? 1 : 0;
        targetCount += review.getDestination() != null ? 1 : 0;
        targetCount += review.getHotel() != null ? 1 : 0;
        targetCount += review.getRestaurant() != null ? 1 : 0;
        targetCount += review.getTrip() != null ? 1 : 0;
        targetCount += review.getRoute() != null ? 1 : 0;

        if (targetCount != 1) {
            throw new IllegalArgumentException("Review must target exactly one entity");
        }
    }
}