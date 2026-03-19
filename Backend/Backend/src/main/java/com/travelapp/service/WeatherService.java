package com.travelapp.service;

import java.util.Map;

public interface WeatherService {
    Map<String, Object> getWeatherForecast(Double lat, Double lng, int days);
}
