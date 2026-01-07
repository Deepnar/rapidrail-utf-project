package com.rapidrail.rapidrail.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.rapidrail.rapidrail.entity.Station;

public interface StationRepository extends JpaRepository<Station, Long> {
    // We don't need special methods here yet. 
    // JpaRepository already gives us .findAll() automatically.
}
