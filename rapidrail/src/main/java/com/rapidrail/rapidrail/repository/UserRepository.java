package com.rapidrail.rapidrail.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.rapidrail.rapidrail.entity.User;

// JpaRepository<EntityName, ID_Type>
public interface UserRepository extends JpaRepository<User, Long> {

    // This magic method tells Hibernate: 
    // "SELECT * FROM users WHERE username = ?"
    Optional<User> findByUsername(String username);
}
