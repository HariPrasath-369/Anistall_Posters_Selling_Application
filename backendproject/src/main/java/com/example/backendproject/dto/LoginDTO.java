// backendproject/src/main/java/com/example/backendproject/dto/LoginDTO.java
package com.example.backendproject.dto;

public class LoginDTO {
    private String email;
    private String password;
    
    // Getters and Setters
    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
    }
    
    public String getPassword() {
        return password;
    }
    
    public void setPassword(String password) {
        this.password = password;
    }
}