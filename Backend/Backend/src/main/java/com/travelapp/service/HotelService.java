package com.travelapp.service;

import com.travelapp.model.Hotel;
import java.util.List;

public interface HotelService {
    List<Hotel> getHotelsByDestination(Long destinationId);
    List<Hotel> getTopRatedHotelsByDestination(Long destinationId);
    Hotel addHotel(Hotel hotel);
}