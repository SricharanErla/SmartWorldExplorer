package com.travelapp.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GoogleMapsRouteResponse {

    private String origin;
    private String destination;

    /** Human-readable distance, e.g. "15.3 km" */
    private String distanceText;

    /** Distance in metres */
    private long distanceMeters;

    /** Human-readable travel time, e.g. "23 mins" */
    private String durationText;

    /** Travel time in seconds */
    private long durationSeconds;

    /** Travel mode used: driving / walking / bicycling / transit */
    private String travelMode;

    /** Encoded polyline for the full route path */
    private String overviewPolyline;

    /** Plain-text turn-by-turn directions */
    private List<String> steps;
}
