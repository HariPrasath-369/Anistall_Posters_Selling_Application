// package com.example.backendproject.service;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;

// import com.example.backendproject.entity.SignEntity;
// import com.example.backendproject.repository.signRepo;

// @Service
// public class signService {

//     @Autowired
//     private signRepo signRepo;

   
//     public String signup(SignEntity user) {

//         if (signRepo.findByEmail(user.getEmail()).isPresent()) {
//             return "EMAIL_ALREADY_EXISTS";
//         }

//         // user.setProvider("LOCAL");
//         signRepo.save(user);
//         return "SIGNUP_SUCCESS";
//     }

    
//     public String googleSignup(String name, String email) {

//         if (signRepo.findByEmail(email).isPresent()) {
//             return "SIGNUP_SUCCESS"; // already exists → treat as success
//         }

//         SignEntity user = new SignEntity();
//         user.setName(name);
//         user.setEmail(email);
//         user.setPassword("GOOGLE_AUTH");
//         user.setPhone("NA");
//         // user.setProvider("GOOGLE");

//         signRepo.save(user);
//         return "SIGNUP_SUCCESS";
//     }
// }
