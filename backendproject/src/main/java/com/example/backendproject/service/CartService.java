package com.example.backendproject.service;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.backendproject.dto.CartDTO;
import com.example.backendproject.entity.Cart;
import com.example.backendproject.entity.Polaroid;
import com.example.backendproject.entity.Poster;
import com.example.backendproject.entity.User;
import com.example.backendproject.repository.CartRepository;
import com.example.backendproject.repository.PolaroidRepository;
import com.example.backendproject.repository.PosterRepository;
import com.example.backendproject.repository.UserRepository;

@Service
@Transactional
public class CartService {
    
    @Autowired
    private CartRepository cartRepository;
    
    @Autowired
    private PosterRepository posterRepository;
    
    @Autowired
    private PolaroidRepository polaroidRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public CartDTO addToCart(Long userId, Long itemId, String itemType, Integer quantity) {
        Cart existingItem = null;
        
        // Check if item already exists in cart
        if ("poster".equals(itemType)) {
            existingItem = cartRepository.findByUserIdAndPosterId(userId, itemId);
        } else if ("polaroid".equals(itemType)) {
            existingItem = cartRepository.findByUserIdAndPolaroidId(userId, itemId);
        }
        
        if (existingItem != null) {
            existingItem.setQuantity(existingItem.getQuantity() + quantity);
            cartRepository.save(existingItem);
            return convertToDTO(existingItem);
        }
        
        // Create new cart item
        Cart cart = new Cart();
        
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        cart.setUser(user);
        
        if (null == itemType) {
            throw new RuntimeException("Invalid item type");
        } else switch (itemType) {
            case "poster" -> {
                Poster poster = posterRepository.findById(itemId)
                        .orElseThrow(() -> new RuntimeException("Poster not found"));
                cart.setPoster(poster);
                cart.setPolaroid(null);
            }
            case "polaroid" -> {
                Polaroid polaroid = polaroidRepository.findById(itemId)
                        .orElseThrow(() -> new RuntimeException("Polaroid not found"));
                cart.setPolaroid(polaroid);
                cart.setPoster(null);
            }
            default -> throw new RuntimeException("Invalid item type");
        }
        
        cart.setItemType(itemType);
        cart.setQuantity(quantity);
        
        cartRepository.save(cart);
        return convertToDTO(cart);
    }
    
    public List<CartDTO> getCartItems(Long userId) {
        return cartRepository.findByUserId(userId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public void updateQuantity(Long cartId, Integer quantity) {
        if (quantity < 1) {
            throw new RuntimeException("Quantity must be at least 1");
        }
        
        Cart cart = cartRepository.findById(cartId)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));
        cart.setQuantity(quantity);
        cartRepository.save(cart);
    }
    
    public void removeItem(Long cartId) {
        cartRepository.deleteByCartId(cartId);
    }
    
    public void clearCart(Long userId) {
        cartRepository.deleteByUserId(userId);
    }
    
    private CartDTO convertToDTO(Cart cart) {
        CartDTO dto = new CartDTO();
        dto.setId(cart.getId());
        dto.setUserId(cart.getUser().getId());
        dto.setQuantity(cart.getQuantity());
        dto.setItemType(cart.getItemType());
        
        if ("poster".equals(cart.getItemType()) && cart.getPoster() != null) {
            dto.setItemId(cart.getPoster().getId());
            dto.setTitle(cart.getPoster().getTitle());
            dto.setImageUrl(cart.getPoster().getImageUrl());
            dto.setPrice(cart.getPoster().getPrice());
        } else if ("polaroid".equals(cart.getItemType()) && cart.getPolaroid() != null) {
            dto.setItemId(cart.getPolaroid().getId());
            dto.setTitle(cart.getPolaroid().getTitle());
            dto.setImageUrl(cart.getPolaroid().getImageUrl());
            dto.setPrice(cart.getPolaroid().getPrice());
        }
        
        dto.setTotalPrice(dto.getPrice() * dto.getQuantity());
        return dto;
    }
}