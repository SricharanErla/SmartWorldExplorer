package com.travelapp.service.impl;

import com.travelapp.service.WeatherService;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class WeatherServiceImpl implements WeatherService {

    @Override
    public Map<String, Object> getWeatherForecast(Double lat, Double lng, int days) {
        // In a real application, use OpenWeather API here.
        Map<String, Object> weatherMock = new HashMap<>();
        weatherMock.put("temperature", 28.5);
        weatherMock.put("condition", "Sunny");
        weatherMock.put("description", "Clear sky with a gentle breeze");
        weatherMock.put("recommendation", "Perfect time to visit beaches!");
        return weatherMock;
    }
}
