// package com.example.backendproject.service;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;

// import com.example.backendproject.entity.loginEntity;
// import com.example.backendproject.repository.loginRepo;

// @Service
// public class loginService {

//     @Autowired
//     private loginRepo loginRepo;

//     public String login(String email, String password) {

//         loginEntity user = loginRepo.findByEmail(email).orElse(null);

//         if (user == null) return "USER_NOT_FOUND";
//         if (!user.getPassword().equals(password)) return "INVALID_PASSWORD";

//         return "LOGIN_SUCCESS";
//     }

//     public String googleLogin(String email) {

//         if (loginRepo.findByEmail(email).isEmpty()) {
//             loginEntity user = new loginEntity();
//             user.setEmail(email);
//             user.setPassword("GOOGLE_AUTH");
//             // user.setProvider("GOOGLE");
//             loginRepo.save(user);
//         }

//         return "LOGIN_SUCCESS";
//     }
// }
