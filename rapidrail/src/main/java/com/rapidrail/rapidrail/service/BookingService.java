package com.rapidrail.rapidrail.service;

import java.time.LocalDateTime;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.rapidrail.rapidrail.entity.Station;
import com.rapidrail.rapidrail.entity.Ticket;
import com.rapidrail.rapidrail.entity.User;
import com.rapidrail.rapidrail.repository.StationRepository;
import com.rapidrail.rapidrail.repository.TicketRepository;
import com.rapidrail.rapidrail.repository.UserRepository; // <--- 1. ADD THIS IMPORT

@Service
public class BookingService {

    @Autowired
    private TicketRepository ticketRepository;

    @Autowired
    private StationRepository stationRepository;

    @Autowired
    private UserRepository userRepository;

    private static final double RATE_PER_KM = 5.0;

    @SuppressWarnings("null")
    public Ticket bookTicket(Long userId, Long sourceId, Long destId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        Station source = stationRepository.findById(sourceId).orElseThrow(() -> new RuntimeException("Source invalid"));
        Station dest = stationRepository.findById(destId).orElseThrow(() -> new RuntimeException("Destination invalid"));

        // 1. Calculate Distance
        double distance = Math.abs(source.getDistanceFromStart() - dest.getDistanceFromStart());

        // 2. Calculate Price (Min fare ₹5)
        double price = Math.max(5.0, distance * RATE_PER_KM);

        // 3. Check Wallet
        if (user.getBalance() < price) {
            throw new RuntimeException("Insufficient Balance! Recharge your wallet.");
        }

        // 4. Deduct Balance
        user.setBalance(user.getBalance() - price);
        userRepository.save(user);

        // 5. Create Ticket
        Ticket ticket = new Ticket();

        // --- 2. ADD THIS LINE (Manually create the ID) ---
        ticket.setTicketId(UUID.randomUUID().toString());

        ticket.setUserId(user.getId());
        ticket.setSourceStation(source.getName());
        ticket.setDestinationStation(dest.getName());
        ticket.setAmount(price);
        ticket.setBookingTime(LocalDateTime.now());
        ticket.setActive(true);

        return ticketRepository.save(ticket);
    }
}
