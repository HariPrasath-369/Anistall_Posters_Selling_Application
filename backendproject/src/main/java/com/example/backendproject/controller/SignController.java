// package com.example.backendproject.controller;

// import java.util.HashMap;
// import java.util.Map;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.web.bind.annotation.CrossOrigin;
// import org.springframework.web.bind.annotation.PostMapping;
// import org.springframework.web.bind.annotation.RequestBody;
// import org.springframework.web.bind.annotation.RequestMapping;
// import org.springframework.web.bind.annotation.RestController;

// import com.example.backendproject.entity.SignEntity;
// import com.example.backendproject.service.signService;

// @RestController
// @RequestMapping("/api/auth")
// @CrossOrigin(origins = "http://localhost:3000")
// public class SignController {

//     @Autowired
//     private signService signService;

//     @PostMapping("/sign")
//     public Map<String, Object> signup(@RequestBody SignEntity user) {

//         String result = signService.signup(user);

//         Map<String, Object> response = new HashMap<>();

//         if ("SIGNUP_SUCCESS".equals(result)) {
//             response.put("success", true);
//             response.put("message", "Signup successful");
//             response.put("email", user.getEmail());
//         } else if ("EMAIL_ALREADY_EXISTS".equals(result)) {
//             response.put("success", false);
//             response.put("message", "Email already registered");
//         } else {
//             response.put("success", false);
//             response.put("message", result);
//         }

//         return response;
//     }

//     // 🔹 GOOGLE SIGNUP
//     @PostMapping("/signup/google")
//     public Map<String, Object> googleSignup(@RequestBody Map<String, String> body) {
//         String result = signService.googleSignup(
//                 body.get("name"),
//                 body.get("email"));

//         Map<String, Object> response = new HashMap<>();

//         if ("SIGNUP_SUCCESS".equals(result)) {
//             response.put("success", true);
//             response.put("message", "Google signup successful");
//             response.put("email", body.get("email"));
//         } else {
//             response.put("success", false);
//             response.put("message", result);
//         }

//         return response;
//     }
// }
