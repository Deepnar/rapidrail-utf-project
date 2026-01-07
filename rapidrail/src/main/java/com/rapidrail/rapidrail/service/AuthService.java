package com.rapidrail.rapidrail.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.rapidrail.rapidrail.entity.User;
import com.rapidrail.rapidrail.repository.UserRepository;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    // Register a new user with default ₹500 balance
    public User registerUser(String username, String password) {
        if (userRepository.findByUsername(username).isPresent()) {
            throw new RuntimeException("User already exists!");
        }
        User newUser = new User(username, password, 500.00); // Free ₹500 signup bonus
        return userRepository.save(newUser);
    }

    // Login logic
    public User loginUser(String username, String password) {
        Optional<User> user = userRepository.findByUsername(username);
        if (user.isPresent() && user.get().getPassword().equals(password)) {
            return user.get();
        }
        return null; // Login failed
    }
}
