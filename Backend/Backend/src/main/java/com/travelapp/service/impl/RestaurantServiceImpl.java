package com.travelapp.service.impl;

import com.travelapp.model.Restaurant;
import com.travelapp.repository.RestaurantRepository;
import com.travelapp.service.RestaurantService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RestaurantServiceImpl implements RestaurantService {

    private final RestaurantRepository restaurantRepository;

    @Override
    public List<Restaurant> getRestaurantsByDestination(Long destinationId) {
        return restaurantRepository.findByDestinationId(destinationId);
    }

    @Override
    public List<Restaurant> getRestaurantsByDestinationAndCuisine(Long destinationId, String cuisine) {
        return restaurantRepository.findByDestinationIdAndCuisineContainingIgnoreCase(destinationId, cuisine);
    }

    @Override
    public Restaurant addRestaurant(Restaurant restaurant) {
        return restaurantRepository.save(restaurant);
    }
}