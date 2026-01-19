// package com.example.backendproject.controller;

// import java.util.HashMap;
// import java.util.Map;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.CrossOrigin;
// import org.springframework.web.bind.annotation.PostMapping;
// import org.springframework.web.bind.annotation.RequestBody;
// import org.springframework.web.bind.annotation.RequestMapping;
// import org.springframework.web.bind.annotation.RestController;

// import com.example.backendproject.service.loginService;

// @RestController
// @RequestMapping("/api/auth")
// @CrossOrigin(origins = "http://localhost:3000")
// public class LoginController {

//     @Autowired
//     private loginService loginService;

//     @PostMapping("/login")
// public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> data) {

//     String result = loginService.login(data.get("email"), data.get("password"));

//     Map<String, Object> response = new HashMap<>();

//     if ("LOGIN_SUCCESS".equals(result)) {
//         response.put("success", true);
//         response.put("email", data.get("email"));
//     } else {
//         response.put("success", false);
//         response.put("message", result);
//     }

//     return ResponseEntity.ok(response);
// }

//     @PostMapping("/google")
// public ResponseEntity<Map<String, Object>> google(@RequestBody Map<String, String> body) {

//     String result = loginService.googleLogin(body.get("email"));

//     Map<String, Object> response = new HashMap<>();

//     if ("LOGIN_SUCCESS".equals(result)) {
//         response.put("success", true);
//         response.put("email", body.get("email"));
//     } else {
//         response.put("success", false);
//         response.put("message", result);
//     }

//     return ResponseEntity.ok(response);
// }

// }
