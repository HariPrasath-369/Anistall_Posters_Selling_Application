// backend/src/main/java/com/posterspolaroids/controller/PosterController.java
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
import com.example.backendproject.service.PosterService;

@RestController
@RequestMapping("/api/posters")
@CrossOrigin(origins = "http://localhost:3000")
public class PosterController {
    
    @Autowired
    private PosterService posterService;
    
    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllPosters() {
        Map<String, Object> response = new HashMap<>();
        List<PosterDTO> posters = posterService.getAllPosters();
        response.put("success", true);
        response.put("posters", posters);
        response.put("count", posters.size());
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/category/{category}")
    public ResponseEntity<Map<String, Object>> getPostersByCategory(@PathVariable String category) {
        Map<String, Object> response = new HashMap<>();
        List<PosterDTO> posters = posterService.getPostersByCategory(category);
        response.put("success", true);
        response.put("posters", posters);
        response.put("count", posters.size());
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/search")
    public ResponseEntity<Map<String, Object>> searchPosters(@RequestParam String query) {
        Map<String, Object> response = new HashMap<>();
        List<PosterDTO> posters = posterService.searchPosters(query);
        response.put("success", true);
        response.put("posters", posters);
        response.put("count", posters.size());
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getPosterById(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        
        return posterService.getPosterById(id)
                .map(poster -> {
                    response.put("success", true);
                    response.put("poster", poster);
                    return ResponseEntity.ok(response);
                })
                .orElseGet(() -> {
                    response.put("success", false);
                    response.put("message", "Poster not found");
                    return ResponseEntity.status(404).body(response);
                });
    }
}