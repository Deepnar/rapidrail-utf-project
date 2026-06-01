package com.rapidrail.rapidrail.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.rapidrail.rapidrail.entity.Payment;
import com.rapidrail.rapidrail.service.PaymentService;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    @Value("${razorpay.key-id}")
    private String razorpayKeyId;

    // 1. Initiate Payment - Create a Razorpay Order
    @PostMapping("/initiate")
    public ResponseEntity<?> initiatePayment(@RequestBody Map<String, Object> request) {
        try {
            Long userId = ((Number) request.get("userId")).longValue();
            Double amount = ((Number) request.get("amount")).doubleValue();

            if (amount <= 0) {
                return ResponseEntity.badRequest().body(
                        Map.of("success", false, "message", "Amount must be greater than 0"));
            }

            // Create payment order
            Payment payment = paymentService.createPaymentOrder(userId, amount);

            // Return response with Razorpay order details
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("orderId", payment.getRazorpayOrderId());
            response.put("paymentId", payment.getId());
            response.put("amount", payment.getAmount());
            response.put("keyId", razorpayKeyId);

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("success", false, "message", e.getMessage()));
        }
    }

    // 2. Verify Payment - Called after successful Razorpay payment
    @PostMapping("/verify")
    public ResponseEntity<?> verifyPayment(@RequestBody Map<String, String> request) {
        try {
            String orderId = request.get("orderId");
            String paymentId = request.get("paymentId");
            String signature = request.get("signature");

            if (orderId == null || paymentId == null || signature == null) {
                return ResponseEntity.badRequest()
                        .body(Map.of("success", false, "message", "Missing payment details"));
            }

            // Verify and complete payment
            Payment payment = paymentService.completePayment(orderId, paymentId, signature);

            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Payment completed successfully!");
            response.put("payment", Map.of(
                    "id", payment.getId(),
                    "orderId", payment.getRazorpayOrderId(),
                    "amount", payment.getAmount(),
                    "status", payment.getStatus(),
                    "userId", payment.getUser().getId()));

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("success", false, "message", e.getMessage()));
        }
    }

    // 3. Handle Payment Failure
    @PostMapping("/failure")
    public ResponseEntity<?> handlePaymentFailure(@RequestBody Map<String, String> request) {
        try {
            String orderId = request.get("orderId");
            String failureReason = request.get("failureReason");

            if (orderId == null) {
                return ResponseEntity.badRequest()
                        .body(Map.of("success", false, "message", "Order ID is required"));
            }

            Payment payment = paymentService.failPayment(orderId, failureReason);

            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Payment failure recorded");
            response.put("payment", Map.of(
                    "id", payment.getId(),
                    "orderId", payment.getRazorpayOrderId(),
                    "status", payment.getStatus(),
                    "failureReason", payment.getFailureReason()));

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("success", false, "message", e.getMessage()));
        }
    }

    // 4. Get Payment Status by Order ID
    @GetMapping("/status/{orderId}")
    public ResponseEntity<?> getPaymentStatus(@PathVariable String orderId) {
        try {
            String status = paymentService.getPaymentStatus(orderId);

            if ("NOT_FOUND".equals(status)) {
                return ResponseEntity.notFound().build();
            }

            return ResponseEntity.ok(Map.of(
                    "orderId", orderId,
                    "status", status));

        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("success", false, "message", e.getMessage()));
        }
    }

    // 5. Get Payment History for User
    @GetMapping("/history/{userId}")
    public ResponseEntity<?> getPaymentHistory(@PathVariable Long userId) {
        try {
            List<Payment> payments = paymentService.getPaymentHistory(userId);

            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "userId", userId,
                    "payments", payments));

        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("success", false, "message", e.getMessage()));
        }
    }

    // 6. Get single payment details
    @GetMapping("/{paymentId}")
    public ResponseEntity<?> getPayment(@PathVariable Long paymentId) {
        try {
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "Endpoint not directly implemented in controller"));

        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("success", false, "message", e.getMessage()));
        }
    }
}
