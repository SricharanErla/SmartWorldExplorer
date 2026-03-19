package com.travelapp.service;

import com.travelapp.model.Destination;
import java.util.List;
import java.util.Optional;

public interface DestinationService {
    List<Destination> getAllDestinations();
    Optional<Destination> getDestinationById(Long id);
    List<Destination> searchDestinations(String keyword);
    Destination createDestination(Destination destination);
}