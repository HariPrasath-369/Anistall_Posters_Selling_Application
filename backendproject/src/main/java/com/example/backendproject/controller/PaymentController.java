// backend/src/main/java/com/example/backendproject/controller/PaymentController.java
package com.example.backendproject.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backendproject.service.PaymentService;
import com.stripe.exception.StripeException;

@RestController
@RequestMapping("/api/payment")
@CrossOrigin(origins = "http://localhost:3000")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    @PostMapping("/checkout")
    public Map<String, String> createCheckout() throws StripeException {
        try {
           
            String sessionUrl = paymentService.createCheckoutSession();
            
            Map<String, String> response = new HashMap<>();
            response.put("url", sessionUrl);
            response.put("success", "true");
            
            return response;
        } catch (StripeException e) {
            Map<String, String> response = new HashMap<>();
            response.put("error", e.getMessage());
            response.put("success", "false");
            return response;
        }
    }
}