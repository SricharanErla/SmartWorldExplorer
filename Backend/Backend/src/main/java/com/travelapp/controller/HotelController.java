package com.travelapp.controller;

import com.travelapp.model.Hotel;
import com.travelapp.service.HotelService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hotels")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class HotelController {

    private final HotelService hotelService;

    @GetMapping("/destination/{destinationId}")
    public ResponseEntity<List<Hotel>> getHotelsByDestination(@PathVariable Long destinationId) {
        return ResponseEntity.ok(hotelService.getHotelsByDestination(destinationId));
    }

    @PostMapping
    public ResponseEntity<Hotel> addHotel(@RequestBody Hotel hotel) {
        return ResponseEntity.ok(hotelService.addHotel(hotel));
    }
}
