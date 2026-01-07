package com.rapidrail.rapidrail.controller;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.rapidrail.rapidrail.entity.Ticket;
import com.rapidrail.rapidrail.repository.TicketRepository;
import com.rapidrail.rapidrail.service.BookingService;
import com.rapidrail.rapidrail.service.QrService;

@RestController
@RequestMapping("/api/tickets")
public class TicketController {

    @Autowired
    private BookingService bookingService;

    @Autowired
    private QrService qrService;

    @Autowired
    private TicketRepository ticketRepository; // <--- Added this

    // 1. Book Ticket
    @PostMapping("/book")
    @SuppressWarnings("null")
    public ResponseEntity<?> bookTicket(@RequestBody Map<String, Long> request) {
        try {
            if (request.get("userId") == null || request.get("sourceId") == null || request.get("destId") == null) {
                return ResponseEntity.badRequest().body("Error: Missing userId, sourceId, or destId");
            }

            Long userId = request.get("userId");
            Long sourceId = request.get("sourceId");
            Long destId = request.get("destId");

            Ticket ticket = bookingService.bookTicket(userId, sourceId, destId);
            String qrCodeBase64 = qrService.generateQRCode(ticket.getTicketId());

            Map<String, Object> response = new HashMap<>();
            response.put("ticket", ticket);
            response.put("qrCode", qrCodeBase64);

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // 2. Validate Ticket (NEW FEATURE for TTE)
    // Endpoint: http://localhost:8080/api/tickets/validate/{ticketId}
    @GetMapping("/validate/{ticketId}")
    public ResponseEntity<?> validateTicket(@PathVariable String ticketId) {
        Optional<Ticket> ticket = ticketRepository.findById(ticketId);

        if (ticket.isPresent()) {
            return ResponseEntity.ok(ticket.get());
        } else {
            return ResponseEntity.status(404).body("Invalid Ticket ID");
        }
    }

    // 3. Get Booking History
    // Endpoint: http://localhost:8080/api/tickets/user/{userId}
    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getUserHistory(@PathVariable Long userId) {
        return ResponseEntity.ok(ticketRepository.findByUserId(userId));
    }

    // 4. Get QR Code for an existing ticket
    // Endpoint: http://localhost:8080/api/tickets/qr/{ticketId}
    @GetMapping("/qr/{ticketId}")
    public ResponseEntity<?> getTicketQr(@PathVariable String ticketId) {
        try {
            // Just regenerate the QR from the ID string
            String qrCodeBase64 = qrService.generateQRCode(ticketId);
            Map<String, String> response = new HashMap<>();
            response.put("qrCode", qrCodeBase64);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error generating QR");
        }
    }
}
