package com.rapidrail.rapidrail.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.rapidrail.rapidrail.entity.Ticket;

public interface TicketRepository extends JpaRepository<Ticket, String> {

    // Find all tickets booked by a specific user (History)
    List<Ticket> findByUserId(Long userId);
}
