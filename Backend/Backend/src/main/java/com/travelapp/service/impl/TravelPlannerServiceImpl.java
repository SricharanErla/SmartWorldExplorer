package com.travelapp.service.impl;

import com.travelapp.dto.TravelPlanRequest;
import com.travelapp.dto.TravelPlanResponse;
import com.travelapp.model.*;
import com.travelapp.repository.DestinationRepository;
import com.travelapp.service.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.*;

@Service
@RequiredArgsConstructor
public class TravelPlannerServiceImpl implements TravelPlannerService {

    private final DestinationRepository destinationRepository;
    private final HotelService hotelService;
    private final RestaurantService restaurantService;
    private final RouteService routeService;
    private final WeatherService weatherService;

    @Override
    public TravelPlanResponse generateTravelPlan(TravelPlanRequest request) {
        // 1. Find or Mock Destination
        List<Destination> dests = destinationRepository.findByNameContainingIgnoreCase(request.getDestination());
        Destination dest = dests.isEmpty() ? new Destination(1L, request.getDestination(), "A beautiful place", "IN", 15.2993, 74.1240, null, null) : dests.get(0);

        // 2. Fetch Hotels (Mock filtering by top rated)
        List<Hotel> allHotels = hotelService.getTopRatedHotelsByDestination(dest.getId());
        List<Hotel> selectedHotels = allHotels.isEmpty() ? 
            List.of(new Hotel(1L, "Ocean View", 4.5, new BigDecimal("2000"), dest)) : 
            allHotels.subList(0, Math.min(allHotels.size(), 3));

        // 3. Fetch Restaurants (Recommend based on interests/cuisine)
        List<Restaurant> allRestaurants = restaurantService.getRestaurantsByDestination(dest.getId());
        List<Restaurant> selectedRestaurants = allRestaurants.isEmpty() ?
            List.of(new Restaurant(1L, "Seafood Shack", "Seafood", "$$", dest)) :
            allRestaurants.subList(0, Math.min(allRestaurants.size(), 3));

        // 4. Generate Route
        Route route = routeService.calculateRoute(dest.getLatitude(), dest.getLongitude(), dest.getLatitude() + 0.1, dest.getLongitude() + 0.1, null);

        // 5. Get Weather
        Map<String, Object> weather = weatherService.getWeatherForecast(dest.getLatitude(), dest.getLongitude(), request.getDays());

        // 6. Generate Daily Itinerary
        List<Map<String, Object>> itinerary = new ArrayList<>();
        for (int i = 1; i <= request.getDays(); i++) {
            Map<String, Object> dayPlan = new HashMap<>();
            dayPlan.put("day", i);
            dayPlan.put("morning", "Visit local attractions");
            dayPlan.put("afternoon", "Lunch and " + (request.getInterests() != null && !request.getInterests().isEmpty() ? request.getInterests().get(0) : "exploration"));
            dayPlan.put("evening", "Dinner & Relax");
            itinerary.add(dayPlan);
        }

        // 7. Estimate Cost
        BigDecimal hotelCost = selectedHotels.isEmpty() ? BigDecimal.ZERO : selectedHotels.get(0).getPricePerNight().multiply(BigDecimal.valueOf(request.getDays()));
        BigDecimal foodCost = BigDecimal.valueOf(1500L * request.getDays());
        BigDecimal totalCost = hotelCost.add(foodCost);
        
        Map<String, BigDecimal> budgetBreakdown = new HashMap<>();
        budgetBreakdown.put("accommodation", hotelCost);
        budgetBreakdown.put("food", foodCost);
        budgetBreakdown.put("total", totalCost);
        budgetBreakdown.put("allocated", request.getBudget());

        return TravelPlanResponse.builder()
                .route(route)
                .hotels(selectedHotels)
                .restaurants(selectedRestaurants)
                .weather(weather)
                .itinerary(itinerary)
                .budgetBreakdown(budgetBreakdown)
                .build();
    }
}
