package com.travelapp.controller;

import com.travelapp.dto.TravelPlanRequest;
import com.travelapp.dto.TravelPlanResponse;
import com.travelapp.service.TravelPlannerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/travel")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class TravelPlannerController {

    private final TravelPlannerService travelPlannerService;

    @PostMapping("/plan")
    public ResponseEntity<TravelPlanResponse> planTrip(@RequestBody TravelPlanRequest request) {
        return ResponseEntity.ok(travelPlannerService.generateTravelPlan(request));
    }
}
