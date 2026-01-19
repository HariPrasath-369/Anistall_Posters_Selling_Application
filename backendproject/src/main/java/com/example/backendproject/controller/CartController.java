// backend/src/main/java/com/posterspolaroids/controller/CartController.java
package com.example.backendproject.controller;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.backendproject.dto.CartDTO;
import com.example.backendproject.service.CartService;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:3000")
public class CartController {
    
    @Autowired
    private CartService cartService;
    
    @PostMapping("/add")
    public ResponseEntity<Map<String, Object>> addToCart(
            @RequestParam Long userId,
            @RequestParam Long itemId,
            @RequestParam String itemType,
            @RequestParam(defaultValue = "1") Integer quantity) {
        
        Map<String, Object> response = new HashMap<>();
        
        try {
            CartDTO cartItem = cartService.addToCart(userId, itemId, itemType, quantity);
            response.put("success", true);
            response.put("message", "Item added to cart");
            response.put("cartItem", cartItem);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @GetMapping("/{userId}")
    public ResponseEntity<Map<String, Object>> getCartItems(@PathVariable Long userId) {
        Map<String, Object> response = new HashMap<>();
        
        List<CartDTO> cartItems = cartService.getCartItems(userId);
        double totalAmount = cartItems.stream()
                .mapToDouble(CartDTO::getTotalPrice)
                .sum();
        
        response.put("success", true);
        response.put("cartItems", cartItems);
        response.put("totalAmount", totalAmount);
        response.put("itemCount", cartItems.size());
        
        return ResponseEntity.ok(response);
    }
    
    @PutMapping("/{cartId}/quantity")
    public ResponseEntity<Map<String, Object>> updateQuantity(
            @PathVariable Long cartId,
            @RequestParam Integer quantity) {
        
        Map<String, Object> response = new HashMap<>();
        
        try {
            cartService.updateQuantity(cartId, quantity);
            response.put("success", true);
            response.put("message", "Quantity updated");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @DeleteMapping("/{cartId}")
    public ResponseEntity<Map<String, Object>> removeItem(@PathVariable Long cartId) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            cartService.removeItem(cartId);
            response.put("success", true);
            response.put("message", "Item removed from cart");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @DeleteMapping("/clear/{userId}")
    public ResponseEntity<Map<String, Object>> clearCart(@PathVariable Long userId) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            cartService.clearCart(userId);
            response.put("success", true);
            response.put("message", "Cart cleared");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
}