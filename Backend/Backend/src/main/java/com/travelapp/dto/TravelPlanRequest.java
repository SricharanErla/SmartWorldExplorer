package com.travelapp.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

@Data
public class TravelPlanRequest {
    private String destination;
    private int days;
    private BigDecimal budget;
    private List<String> interests;
}
