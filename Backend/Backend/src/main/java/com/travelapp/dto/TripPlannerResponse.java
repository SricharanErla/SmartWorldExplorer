package com.travelapp.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TripPlannerResponse {

    private Long tripId;
    private String title;
    private String destinationName;
    private Integer numberOfDays;
    private LocalDate startDate;
    private LocalDate endDate;
    private String status;

    @Builder.Default
    private List<String> itinerary = new ArrayList<>();
}
