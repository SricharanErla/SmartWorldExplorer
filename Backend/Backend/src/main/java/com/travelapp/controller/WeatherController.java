package com.travelapp.controller;

import com.travelapp.dto.WeatherResponse;
import com.travelapp.service.WeatherService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/weather")
@RequiredArgsConstructor
public class WeatherController {

    private final WeatherService weatherService;

    /**
     * Get current weather + 5-day forecast for a city name.
     * GET /api/weather?city=Paris
     * GET /api/weather?city=Paris,FR
     */
    @GetMapping
    public ResponseEntity<WeatherResponse> byCity(@RequestParam String city) {
        return ResponseEntity.ok(weatherService.getWeatherByCity(city));
    }

    /**
     * Get current weather + 5-day forecast by geographic coordinates.
     * GET /api/weather/coordinates?lat=48.8566&lon=2.3522
     */
    @GetMapping("/coordinates")
    public ResponseEntity<WeatherResponse> byCoordinates(
            @RequestParam double lat,
            @RequestParam double lon
    ) {
        return ResponseEntity.ok(weatherService.getWeatherByCoordinates(lat, lon));
    }
}
