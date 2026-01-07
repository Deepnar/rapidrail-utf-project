package com.rapidrail.rapidrail.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.rapidrail.rapidrail.entity.Station;
import com.rapidrail.rapidrail.repository.StationRepository;

@RestController
@RequestMapping("/api/stations")
public class StationController {

    @Autowired
    private StationRepository stationRepository;

    // Endpoint: http://localhost:8080/api/stations
    @GetMapping
    public List<Station> getAllStations() {
        return stationRepository.findAll();
    }

    // Admin Endpoint: Add a new station
    @PostMapping
    @SuppressWarnings("null") // <--- This silences the warning
    public Station addStation(@RequestBody Station station) {
        return stationRepository.save(station);
    }
}
