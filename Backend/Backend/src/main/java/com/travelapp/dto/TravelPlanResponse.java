package com.travelapp.dto;

import com.travelapp.model.Hotel;
import com.travelapp.model.Restaurant;
import com.travelapp.model.Route;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Data
@Builder
public class TravelPlanResponse {
    private Route route;
    private List<Hotel> hotels;
    private List<Restaurant> restaurants;
    private Map<String, Object> weather;
    private List<Map<String, Object>> itinerary;
    private Map<String, BigDecimal> budgetBreakdown;
}
