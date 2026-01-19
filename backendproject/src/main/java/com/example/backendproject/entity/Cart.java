// backend/src/main/java/com/posterspolaroids/entity/Cart.java
package com.example.backendproject.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

@Entity
@Table(name = "cart")
public class Cart {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "poster_id")
    private Poster poster;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "polaroid_id")
    private Polaroid polaroid;
    
    @Column(nullable = false)
    private Integer quantity = 1;
    
    @Column(name = "added_at")
    private LocalDateTime addedAt;
    
    @Column(name = "item_type", nullable = false)
    private String itemType; // "poster" or "polaroid"
    
    @PrePersist
    protected void onCreate() {
        addedAt = LocalDateTime.now();
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public User getUser() {
        return user;
    }
    
    public void setUser(User user) {
        this.user = user;
    }
    
    public Poster getPoster() {
        return poster;
    }
    
    public void setPoster(Poster poster) {
        this.poster = poster;
    }
    
    public Polaroid getPolaroid() {
        return polaroid;
    }
    
    public void setPolaroid(Polaroid polaroid) {
        this.polaroid = polaroid;
    }
    
    public Integer getQuantity() {
        return quantity;
    }
    
    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }
    
    public LocalDateTime getAddedAt() {
        return addedAt;
    }
    
    public void setAddedAt(LocalDateTime addedAt) {
        this.addedAt = addedAt;
    }
    
    public String getItemType() {
        return itemType;
    }
    
    public void setItemType(String itemType) {
        this.itemType = itemType;
    }
}