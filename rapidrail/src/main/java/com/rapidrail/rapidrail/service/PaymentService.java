package com.rapidrail.rapidrail.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.apache.commons.codec.digest.HmacAlgorithms;
import org.apache.commons.codec.digest.HmacUtils;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.rapidrail.rapidrail.entity.Payment;
import com.rapidrail.rapidrail.entity.User;
import com.rapidrail.rapidrail.repository.PaymentRepository;
import com.rapidrail.rapidrail.repository.UserRepository;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private UserRepository userRepository;

    @Value("${razorpay.key-id}")
    private String razorpayKeyId;

    @Value("${razorpay.key-secret}")
    private String razorpayKeySecret;

    private RazorpayClient razorpayClient;

    public PaymentService() {
    }

    // Initialize Razorpay client
    private synchronized RazorpayClient getRazorpayClient() throws RazorpayException {
        if (razorpayClient == null) {
            razorpayClient = new RazorpayClient(razorpayKeyId, razorpayKeySecret);
        }
        return razorpayClient;
    }

    // 1. Create a Razorpay Order for adding money to vault
    public Payment createPaymentOrder(Long userId, Double amount) throws Exception {
        Optional<User> userOptional = userRepository.findById(userId);
        if (!userOptional.isPresent()) {
            throw new RuntimeException("User not found!");
        }

        User user = userOptional.get();

        try {
            RazorpayClient client = getRazorpayClient();

            // Create order JSON
            JSONObject orderRequest = new JSONObject();
            orderRequest.put("amount", (long) (amount * 100)); // Amount in paise
            orderRequest.put("currency", "INR");
            orderRequest.put("receipt", "vault_" + userId + "_" + System.currentTimeMillis());
            orderRequest.put("description", "Add money to RapidRail Vault");

            // Create order via Razorpay API
            com.razorpay.Order order = client.orders.create(orderRequest);

            // Save payment record with PENDING status
            Payment payment = new Payment(user, amount, order.get("id").toString());
            payment.setStatus("PENDING");
            payment.setCreatedAt(LocalDateTime.now());

            return paymentRepository.save(payment);

        } catch (RazorpayException e) {
            throw new RuntimeException("Failed to create Razorpay order: " + e.getMessage());
        }
    }

    // 2. Verify Razorpay Payment Signature
    public boolean verifyPaymentSignature(String orderId, String paymentId, String signature)
            throws Exception {
        String message = orderId + "|" + paymentId;
        String expectedSignature = new HmacUtils(HmacAlgorithms.HMAC_SHA_256, razorpayKeySecret)
                .hmacHex(message);

        return expectedSignature.equals(signature);
    }

    // 3. Complete the payment and update user balance
    public Payment completePayment(String orderId, String paymentId, String signature)
            throws Exception {
        Optional<Payment> paymentOptional = paymentRepository.findByRazorpayOrderId(orderId);
        if (!paymentOptional.isPresent()) {
            throw new RuntimeException("Payment record not found!");
        }

        Payment payment = paymentOptional.get();

        // Verify signature
        if (!verifyPaymentSignature(orderId, paymentId, signature)) {
            payment.setStatus("FAILED");
            payment.setFailureReason("Signature verification failed");
            payment.setUpdatedAt(LocalDateTime.now());
            paymentRepository.save(payment);
            throw new RuntimeException("Payment signature verification failed!");
        }

        // Update payment record
        payment.setRazorpayPaymentId(paymentId);
        payment.setRazorpaySignature(signature);
        payment.setStatus("COMPLETED");
        payment.setUpdatedAt(LocalDateTime.now());

        // Update user balance
        User user = payment.getUser();
        user.setBalance(user.getBalance() + payment.getAmount());
        userRepository.save(user);

        paymentRepository.save(payment);

        return payment;
    }

    // 4. Handle failed payment
    public Payment failPayment(String orderId, String failureReason) {
        Optional<Payment> paymentOptional = paymentRepository.findByRazorpayOrderId(orderId);
        if (!paymentOptional.isPresent()) {
            throw new RuntimeException("Payment record not found!");
        }

        Payment payment = paymentOptional.get();
        payment.setStatus("FAILED");
        payment.setFailureReason(failureReason);
        payment.setUpdatedAt(LocalDateTime.now());

        return paymentRepository.save(payment);
    }

    // 5. Get payment history for a user
    public List<Payment> getPaymentHistory(Long userId) {
        return paymentRepository.findByUserId(userId);
    }

    // 6. Get payment by order ID
    public Optional<Payment> getPaymentByOrderId(String orderId) {
        return paymentRepository.findByRazorpayOrderId(orderId);
    }

    // 7. Get payment status
    public String getPaymentStatus(String orderId) {
        Optional<Payment> payment = paymentRepository.findByRazorpayOrderId(orderId);
        return payment.isPresent() ? payment.get().getStatus() : "NOT_FOUND";
    }
}
