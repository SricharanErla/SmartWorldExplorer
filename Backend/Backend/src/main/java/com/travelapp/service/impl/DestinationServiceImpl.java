package com.travelapp.service.impl;

import com.travelapp.model.Destination;
import com.travelapp.repository.DestinationRepository;
import com.travelapp.service.DestinationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class DestinationServiceImpl implements DestinationService {

    private final DestinationRepository destinationRepository;

    @Override
    public List<Destination> getAllDestinations() {
        return destinationRepository.findAll();
    }

    @Override
    public Optional<Destination> getDestinationById(Long id) {
        return destinationRepository.findById(id);
    }

    @Override
    public List<Destination> searchDestinations(String keyword) {
        return destinationRepository.findByNameContainingIgnoreCase(keyword);
    }

    @Override
    public Destination createDestination(Destination destination) {
        return destinationRepository.save(destination);
    }
}