package com.travelapp.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TripPlannerRequest {

    @NotNull
    private Long userId;

    @NotNull
    private Long destinationId;

    @NotNull
    @Min(1)
    private Integer numberOfDays;

    private String title;

    private BigDecimal budget;

    private LocalDate startDate;

    @Builder.Default
    private List<Long> hotelIds = new ArrayList<>();

    @Builder.Default
    private List<Long> restaurantIds = new ArrayList<>();
}
