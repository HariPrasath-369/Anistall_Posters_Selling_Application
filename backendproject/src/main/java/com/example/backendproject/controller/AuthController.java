// backend/src/main/java/com/example/backendproject/controller/AuthController.java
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

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class AuthController {
    
    @Autowired
    private UserService userService;

    @PostMapping("/signup")
    public ResponseEntity<Map<String, Object>> signup(
            @RequestBody SignupDTO signupDTO,
            HttpServletRequest request
    ) {
        Map<String, Object> response = new HashMap<>();

        // Validate input
        if (!ValidationUtil.isValidEmail(signupDTO.getEmail())) {
            response.put("success", false);
            response.put("message", "Invalid email format");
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

        // Check if user already exists
        if (userService.getUserByEmail(signupDTO.getEmail()).isPresent()) {
            response.put("success", false);
            response.put("message", "Email already registered");
            return ResponseEntity.badRequest().body(response);
        }

        try {
            User user = userService.registerUser(signupDTO);

            // Create session
            HttpSession oldSession = request.getSession(false);
            if (oldSession != null) {
                oldSession.invalidate();
            }

            HttpSession newSession = request.getSession(true);
            newSession.setAttribute("USER_ID", user.getId());
            newSession.setAttribute("USER_EMAIL", user.getEmail());
            newSession.setAttribute("USER_NAME", user.getName());

            response.put("success", true);
            response.put("message", "Registration successful");
            response.put("userId", user.getId());
            response.put("user", user);

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Registration failed: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(
            @RequestBody LoginDTO loginDTO,
            HttpServletRequest request
    ) {
        Map<String, Object> response = new HashMap<>();

        if (!ValidationUtil.isValidEmail(loginDTO.getEmail())) {
            response.put("success", false);
            response.put("message", "Invalid email format");
            return ResponseEntity.badRequest().body(response);
        }

        if (!ValidationUtil.isValidPassword(loginDTO.getPassword())) {
            response.put("success", false);
            response.put("message", "Password must be at least 6 characters");
            return ResponseEntity.badRequest().body(response);
        }

        if (!userService.authenticate(loginDTO)) {
            response.put("success", false);
            response.put("message", "Invalid credentials");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }

        User user = userService.getUserByEmail(loginDTO.getEmail()).get();

        // Create session
        HttpSession oldSession = request.getSession(false);
        if (oldSession != null) {
            oldSession.invalidate();
        }

        HttpSession newSession = request.getSession(true);
        newSession.setAttribute("USER_ID", user.getId());
        newSession.setAttribute("USER_EMAIL", user.getEmail());
        newSession.setAttribute("USER_NAME", user.getName());

        response.put("success", true);
        response.put("message", "Login successful");
        response.put("userId", user.getId());
        response.put("email", user.getEmail()); // Add email to response
        response.put("user", user); // Add full user object

        return ResponseEntity.ok(response);
    }

    // Add Google login endpoint
    @PostMapping("/google")
    public ResponseEntity<Map<String, Object>> googleLogin(
            @RequestBody Map<String, String> googleData,
            HttpServletRequest request
    ) {
        Map<String, Object> response = new HashMap<>();
        String email = googleData.get("email");
        String name = googleData.get("name");

        if (email == null || email.isEmpty()) {
            response.put("success", false);
            response.put("message", "Email is required");
            return ResponseEntity.badRequest().body(response);
        }

        try {
            Optional<User> userOptional = userService.getUserByEmail(email);
            User user;

            if (userOptional.isPresent()) {
                // Existing user - login
                user = userOptional.get();
            } else {
                // New user - create account
                SignupDTO signupDTO = new SignupDTO();
                signupDTO.setEmail(email);
                signupDTO.setName(name != null ? name : "Google User");
                signupDTO.setPassword("GOOGLE_AUTH"); // Dummy password for Google users
                signupDTO.setConfirmPassword("GOOGLE_AUTH");

                user = userService.registerUser(signupDTO);
            }

            // Create session
            HttpSession session = request.getSession(true);
            session.setAttribute("USER_ID", user.getId());
            session.setAttribute("USER_EMAIL", user.getEmail());
            session.setAttribute("USER_NAME", user.getName());

            response.put("success", true);
            response.put("message", "Google login successful");
            response.put("userId", user.getId());
            response.put("email", user.getEmail());
            response.put("user", user);

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Google login failed: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    // Add Google signup endpoint
    @PostMapping("/signup/google")
    public ResponseEntity<Map<String, Object>> googleSignup(
            @RequestBody Map<String, String> googleData,
            HttpServletRequest request
    ) {
        Map<String, Object> response = new HashMap<>();
        String email = googleData.get("email");
        String name = googleData.get("name");

        if (email == null || email.isEmpty()) {
            response.put("success", false);
            response.put("message", "Email is required");
            return ResponseEntity.badRequest().body(response);
        }

        try {
            // Check if user already exists
            if (userService.getUserByEmail(email).isPresent()) {
                response.put("success", false);
                response.put("message", "Email already registered");
                return ResponseEntity.badRequest().body(response);
            }

            // Create new user
            SignupDTO signupDTO = new SignupDTO();
            signupDTO.setEmail(email);
            signupDTO.setName(name != null ? name : "Google User");
            signupDTO.setPassword("GOOGLE_AUTH");
            signupDTO.setConfirmPassword("GOOGLE_AUTH");

            User user = userService.registerUser(signupDTO);

            // Create session
            HttpSession session = request.getSession(true);
            session.setAttribute("USER_ID", user.getId());
            session.setAttribute("USER_EMAIL", user.getEmail());
            session.setAttribute("USER_NAME", user.getName());

            response.put("success", true);
            response.put("message", "Google signup successful");
            response.put("userId", user.getId());
            response.put("email", user.getEmail());
            response.put("user", user);

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Google signup failed: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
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

    @GetMapping("/ping")
    public String ping() {
        return "UP";
    }

    @GetMapping("/me")
    public ResponseEntity<Map<String, Object>> getLoggedInUser(HttpSession session) {
        Map<String, Object> response = new HashMap<>();

        Long userId = (Long) session.getAttribute("USER_ID");
        String email = (String) session.getAttribute("USER_EMAIL");

        if (email == null && userId == null) {
            response.put("success", false);
            response.put("message", "User not authenticated");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }

        Optional<User> userOptional;
        if (userId != null) {
            userOptional = userService.getUserById(userId);
        } else {
            userOptional = userService.getUserByEmail(email);
        }

        if (userOptional.isPresent()) {
            response.put("success", true);
            response.put("user", userOptional.get());
            return ResponseEntity.ok(response);
        }

        response.put("success", false);
        response.put("message", "User not found");
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
    }

    @PostMapping("/guest")
    public ResponseEntity<Map<String, Object>> guestLogin(HttpSession session) {
        Map<String, Object> response = new HashMap<>();
        
        session.setAttribute("role", "GUEST");
        session.setAttribute("isAuthenticated", true);
        
        response.put("success", true);
        response.put("message", "Guest login successful");
        response.put("role", "GUEST");
        
        return ResponseEntity.ok(response);
    }

    @PostMapping("/logout")
    public ResponseEntity<Map<String, Object>> logout(HttpSession session) {
        Map<String, Object> response = new HashMap<>();
        
        session.invalidate();
        response.put("success", true);
        response.put("message", "Logout successful");
        
        return ResponseEntity.ok(response);
    }
}