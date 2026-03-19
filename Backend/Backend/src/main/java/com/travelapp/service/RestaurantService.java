package com.travelapp.service;

import com.travelapp.model.Restaurant;
import java.util.List;

public interface RestaurantService {
    List<Restaurant> getRestaurantsByDestination(Long destinationId);
    List<Restaurant> getRestaurantsByDestinationAndCuisine(Long destinationId, String cuisine);
    Restaurant addRestaurant(Restaurant restaurant);
}