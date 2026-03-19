package com.travelapp.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.util.List;

/** Create/update route payload */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class RouteRequest {

    @NotBlank(message = "Route name is required")
    private String name;

    private String description;

    private Double totalDistanceKm;

    private Integer estimatedDurationMinutes;

    private String difficulty;

    @NotNull(message = "stops list is required")
    @NotEmpty(message = "stops list must contain at least one location")
    private List<Long> locationIds;
}
