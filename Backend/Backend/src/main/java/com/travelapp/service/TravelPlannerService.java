package com.travelapp.service;

import com.travelapp.dto.TravelPlanRequest;
import com.travelapp.dto.TravelPlanResponse;

public interface TravelPlannerService {
    TravelPlanResponse generateTravelPlan(TravelPlanRequest request);
}
