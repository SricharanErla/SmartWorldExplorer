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
public class WeatherResponse {

    // ── Location ──────────────────────────────────────────────────
    private String city;
    private String country;
    private double latitude;
    private double longitude;

    // ── Current conditions ────────────────────────────────────────
    /** Temperature in Celsius */
    private double temperatureCelsius;
    /** Temperature in Fahrenheit */
    private double temperatureFahrenheit;
    /** Feels-like temperature in Celsius */
    private double feelsLikeCelsius;
    private int    humidity;           // %
    private double windSpeedKmh;
    private int    cloudCoverPercent;
    private String conditionMain;      // e.g. "Clouds"
    private String conditionDescription; // e.g. "broken clouds"
    private String conditionIcon;      // OpenWeather icon code

    // ── Best-time-to-visit advice ─────────────────────────────────
    private String bestTimeToVisit;

    // ── 5-day forecast (one entry per day) ───────────────────────
    private List<DailyForecast> forecast;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class DailyForecast {
        private String date;
        private double minTempCelsius;
        private double maxTempCelsius;
        private String conditionDescription;
        private String conditionIcon;
    }
}
