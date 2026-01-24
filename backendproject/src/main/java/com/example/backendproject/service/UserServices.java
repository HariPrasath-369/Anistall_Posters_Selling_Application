package com.example.backendproject.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.backendproject.entity.UserEntity;
import com.example.backendproject.repository.UserRepositor;
@Service
public class UserServices {
    
    @Autowired
    private UserRepositor userRepository;
    
    // GET all users
    public List<UserEntity> getAllUsers() {
        return userRepository.findAll();
    }
    
    // GET user by ID
    public Optional<UserEntity> getUserById(Long id) {
        return userRepository.findById(id);
    }
    
    // GET user by email
    public Optional<UserEntity> getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }
    
    // POST - create new user
    public UserEntity createUser(UserEntity user) {
        // Check if email already exists
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        
        // Check if phone number already exists
        if (userRepository.existsByPhoneNumber(user.getPhoneNumber())) {
            throw new RuntimeException("Phone number already exists");
        }
        
        return userRepository.save(user);
    }
    
    // PUT - update entire user
    public UserEntity updateUser(Long id, UserEntity userDetails) {
        UserEntity user = userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
        
        // Check if new email conflicts with existing users
        if (!user.getEmail().equals(userDetails.getEmail()) && 
            userRepository.existsByEmail(userDetails.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        
        // Check if new phone number conflicts
        if (!user.getPhoneNumber().equals(userDetails.getPhoneNumber()) && 
            userRepository.existsByPhoneNumber(userDetails.getPhoneNumber())) {
            throw new RuntimeException("Phone number already exists");
        }
        
        user.setName(userDetails.getName());
        user.setEmail(userDetails.getEmail());
        user.setPhoneNumber(userDetails.getPhoneNumber());
        user.setPassword(userDetails.getPassword());
        
        return userRepository.save(user);
    }
    
    // PATCH - partial update
    public UserEntity patchUser(Long id, UserEntity userUpdates) {
        UserEntity user = userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
        
        if (userUpdates.getName() != null) {
            user.setName(userUpdates.getName());
        }
        
        if (userUpdates.getEmail() != null && !userUpdates.getEmail().equals(user.getEmail())) {
            if (userRepository.existsByEmail(userUpdates.getEmail())) {
                throw new RuntimeException("Email already exists");
            }
            user.setEmail(userUpdates.getEmail());
        }
        
        if (userUpdates.getPhoneNumber() != null && !userUpdates.getPhoneNumber().equals(user.getPhoneNumber())) {
            if (userRepository.existsByPhoneNumber(userUpdates.getPhoneNumber())) {
                throw new RuntimeException("Phone number already exists");
            }
            user.setPhoneNumber(userUpdates.getPhoneNumber());
        }
        
        if (userUpdates.getPassword() != null) {
            user.setPassword(userUpdates.getPassword());
        }
        
        return userRepository.save(user);
    }
    
    // DELETE user
    public void deleteUser(Long id) {
        UserEntity user = userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
        userRepository.delete(user);
    }
    
    // Check if user exists
    public boolean userExists(Long id) {
        return userRepository.existsById(id);
    }
    
    // OPTIONS - get supported methods
    public String getSupportedMethods() {
        return "GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS, TRACE";
    }
    
    // TRACE - echo user info
    public String traceUser(Long id) {
        UserEntity user = userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
        
        return ("""
                TRACE request for User:
                ID: """ + user.getId() + "\n" +
               "Name: " + user.getName() + "\n" +
               "Email: " + user.getEmail() + "\n" +
               "Phone: " + user.getPhoneNumber() + "\n" +
               "Timestamp: " + System.currentTimeMillis());
    }
}