package com.example.backendproject.controller;


import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.backendproject.entity.UserEntity;
import com.example.backendproject.service.UserServices;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/user")
@Validated
public class UserController {
    
    @Autowired
    private UserServices userService;
    

    @GetMapping
    public ResponseEntity<List<UserEntity>> getAllUsers() {
        List<UserEntity> users = userService.getAllUsers();
        return ResponseEntity.ok(users);
    }
    
    // 2. GET - Retrieve single user by ID
    @GetMapping("/{id}")
    public ResponseEntity<UserEntity> getUserById(@PathVariable Long id) {
        Optional<UserEntity> user = userService.getUserById(id);
        return user.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    // 3. GET - Retrieve user by email (query parameter)
    @GetMapping("/by-email")
    public ResponseEntity<UserEntity> getUserByEmail(@RequestParam String email) {
        Optional<UserEntity> user = userService.getUserByEmail(email);
        return user.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    // 4. POST - Create new user
    @PostMapping("/insert")
    public ResponseEntity<?> createUser(@Valid @RequestBody UserEntity user) {
        try {
            UserEntity createdUser = userService.createUser(user);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdUser);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    // 5. PUT - Update entire user
    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id, @Valid @RequestBody UserEntity user) {
        try {
            UserEntity updatedUser = userService.updateUser(id, user);
            return ResponseEntity.ok(updatedUser);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }
    
    // 6. DELETE - Delete user
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        try {
            userService.deleteUser(id);
            return ResponseEntity.ok("User deleted successfully");
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }
    
    // 7. PATCH - Partial update
    @PatchMapping("/{id}")
    public ResponseEntity<?> patchUser(@PathVariable Long id, @RequestBody UserEntity userUpdates) {
        try {
            UserEntity patchedUser = userService.patchUser(id, userUpdates);
            return ResponseEntity.ok(patchedUser);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }
    @RequestMapping(value = "/{id}", method = RequestMethod.HEAD)
public ResponseEntity<Void> headUser(@PathVariable Long id) {
    Optional<UserEntity> userOptional = userService.getUserById(id);
    HttpHeaders headers = new HttpHeaders();
    
    if (userOptional.isPresent()) {
        UserEntity user = userOptional.get();
        
        // Add user information in headers
        headers.add("X-User-Exists", "true");
        headers.add("X-User-Id", user.getId().toString());
        headers.add("X-User-Name", user.getName());
        headers.add("X-User-Email", user.getEmail());
        headers.add("X-User-Phone", user.getPhoneNumber());
        headers.add("X-Created-At", user.getCreatedAt() != null ? 
            user.getCreatedAt().toString() : "N/A");
        headers.add("X-Last-Modified", user.getUpdatedAt() != null ? 
            user.getUpdatedAt().toString() : "N/A");
        headers.add("X-Content-Type", "application/json");
        headers.add("X-Content-Length", "150"); // Example fixed length
        
        return ResponseEntity.ok()
                .headers(headers)
                .build();
    } else {
        headers.add("X-User-Exists", "false");
        headers.add("X-Error", "User not found");
        
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .headers(headers)
                .build();
    }
}
    @RequestMapping(method = RequestMethod.OPTIONS)
    public ResponseEntity<Void> optionsUsers() {
        HttpHeaders headers = new HttpHeaders();
        headers.add("Allow", userService.getSupportedMethods());
        headers.add("X-API-Version", "1.0");
        headers.add("X-Entity", "User");
        return ResponseEntity.ok().headers(headers).build();
    }
    
    @RequestMapping(value = "/{id}/trace", method = RequestMethod.TRACE)
    public ResponseEntity<String> traceUser(@PathVariable Long id) {
        try {
            String traceInfo = userService.traceUser(id);
            return ResponseEntity.ok()
                    .header("Content-Type", "message/http")
                    .body(traceInfo);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("TRACE failed: " + e.getMessage());
        }
    }
}