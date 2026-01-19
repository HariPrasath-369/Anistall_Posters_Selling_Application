// backend/src/main/java/com/posterspolaroids/controller/PolaroidController.java
package com.example.backendproject.controller;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.backendproject.dto.PosterDTO;
import com.example.backendproject.service.PolaroidService;

@RestController
@RequestMapping("/api/polaroids")
@CrossOrigin(origins = "http://localhost:3000")
public class PolaroidController {
    
    @Autowired
    private PolaroidService polaroidService;
    
    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllPolaroids() {
        Map<String, Object> response = new HashMap<>();
        List<PosterDTO> polaroids = polaroidService.getAllPolaroids();
        response.put("success", true);
        response.put("polaroids", polaroids);
        response.put("count", polaroids.size());
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/category/{category}")
    public ResponseEntity<Map<String, Object>> getPolaroidsByCategory(@PathVariable String category) {
        Map<String, Object> response = new HashMap<>();
        List<PosterDTO> polaroids = polaroidService.getPolaroidsByCategory(category);
        response.put("success", true);
        response.put("polaroids", polaroids);
        response.put("count", polaroids.size());
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/search")
    public ResponseEntity<Map<String, Object>> searchPolaroids(@RequestParam String query) {
        Map<String, Object> response = new HashMap<>();
        List<PosterDTO> polaroids = polaroidService.searchPolaroids(query);
        response.put("success", true);
        response.put("polaroids", polaroids);
        response.put("count", polaroids.size());
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getPolaroidById(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        
        return polaroidService.getPolaroidById(id)
                .map(polaroid -> {
                    response.put("success", true);
                    response.put("polaroid", polaroid);
                    return ResponseEntity.ok(response);
                })
                .orElseGet(() -> {
                    response.put("success", false);
                    response.put("message", "Polaroid not found");
                    return ResponseEntity.status(404).body(response);
                });
    }
}