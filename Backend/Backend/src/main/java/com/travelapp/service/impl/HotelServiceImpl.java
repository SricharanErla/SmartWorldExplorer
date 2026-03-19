package com.travelapp.service.impl;

import com.travelapp.model.Hotel;
import com.travelapp.repository.HotelRepository;
import com.travelapp.service.HotelService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class HotelServiceImpl implements HotelService {

    private final HotelRepository hotelRepository;

    @Override
    public List<Hotel> getHotelsByDestination(Long destinationId) {
        return hotelRepository.findByDestinationId(destinationId);
    }

    @Override
    public List<Hotel> getTopRatedHotelsByDestination(Long destinationId) {
        return hotelRepository.findByDestinationIdOrderByRatingDesc(destinationId);
    }

    @Override
    public Hotel addHotel(Hotel hotel) {
        return hotelRepository.save(hotel);
    }
}