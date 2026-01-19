// backend/src/main/java/com/posterspolaroids/controller/AuthController.java
package com.example.backendproject.controller;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backendproject.dto.LoginDTO;
import com.example.backendproject.dto.SignupDTO;
import com.example.backendproject.entity.User;
import com.example.backendproject.service.UserService;
import com.example.backendproject.util.ValidationUtil;

import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {
    
    @Autowired
    private UserService userService;
    
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody LoginDTO loginDTO) {
        Map<String, Object> response = new HashMap<>();
        
        // Validate email
        if (!ValidationUtil.isValidEmail(loginDTO.getEmail())) {
            response.put("success", false);
            response.put("message", "Invalid email format");
            return ResponseEntity.badRequest().body(response);
        }
        
        // Validate password
        if (!ValidationUtil.isValidPassword(loginDTO.getPassword())) {
            response.put("success", false);
            response.put("message", "Password must be at least 6 characters");
            return ResponseEntity.badRequest().body(response);
        }
        
        boolean isAuthenticated = userService.authenticate(loginDTO);
        
        if (isAuthenticated) {
            Optional<User> userOptional = userService.getUserByEmail(loginDTO.getEmail());
            if (userOptional.isPresent()) {
                User user = userOptional.get();
                response.put("success", true);
                response.put("message", "Login successful");
                response.put("userId", user.getId());
                response.put("user", user);
                return ResponseEntity.ok(response);
            }
        }
        
        // Check if email exists
        boolean emailExists = userService.emailExists(loginDTO.getEmail());
        
        if (!emailExists) {
            response.put("success", false);
            response.put("message", "Email not found. Redirecting to signup.");
            response.put("redirectToSignup", true);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        } else {
            response.put("success", false);
            response.put("message", "Invalid password");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }
    }
    
    @PostMapping("/signup")
    public ResponseEntity<Map<String, Object>> signup(@RequestBody SignupDTO signupDTO) {
        Map<String, Object> response = new HashMap<>();
        
        // Validate all fields
        if (!ValidationUtil.isValidName(signupDTO.getName())) {
            response.put("success", false);
            response.put("message", "Name must be at least 2 characters");
            return ResponseEntity.badRequest().body(response);
        }
        
        if (!ValidationUtil.isValidEmail(signupDTO.getEmail())) {
            response.put("success", false);
            response.put("message", "Invalid email format");
            return ResponseEntity.badRequest().body(response);
        }
        
        if (!ValidationUtil.isValidPhone(signupDTO.getPhoneNumber())) {
            response.put("success", false);
            response.put("message", "Invalid phone number format");
            return ResponseEntity.badRequest().body(response);
        }
        
        if (!ValidationUtil.isValidPassword(signupDTO.getPassword())) {
            response.put("success", false);
            response.put("message", "Password must be at least 6 characters");
            return ResponseEntity.badRequest().body(response);
        }
        
        if (!signupDTO.getPassword().equals(signupDTO.getConfirmPassword())) {
            response.put("success", false);
            response.put("message", "Passwords do not match");
            return ResponseEntity.badRequest().body(response);
        }
        
        // Check if email already exists
        if (userService.emailExists(signupDTO.getEmail())) {
            response.put("success", false);
            response.put("message", "Email already registered");
            return ResponseEntity.badRequest().body(response);
        }
        
        User user = userService.registerUser(signupDTO);
        
        response.put("success", true);
        response.put("message", "Registration successful");
        response.put("userId", user.getId());
        response.put("user", user);
        
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/user/{id}")
    public ResponseEntity<Map<String, Object>> getUser(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        
        Optional<User> userOptional = userService.getUserById(id);
        
        if (userOptional.isPresent()) {
            response.put("success", true);
            response.put("user", userOptional.get());
            return ResponseEntity.ok(response);
        } else {
            response.put("success", false);
            response.put("message", "User not found");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
    }
    @PostMapping("/guest")
public ResponseEntity<String> guestLogin(HttpSession session) {
    session.setAttribute("role", "GUEST");
    session.setAttribute("isAuthenticated", true);
    return ResponseEntity.ok("GUEST_LOGIN_SUCCESS");
}

}