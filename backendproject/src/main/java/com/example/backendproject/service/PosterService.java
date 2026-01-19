// backend/src/main/java/com/posterspolaroids/service/PosterService.java
package com.example.backendproject.service;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.backendproject.dto.PosterDTO;
import com.example.backendproject.entity.Poster;
import com.example.backendproject.repository.PosterRepository;

@Service
public class PosterService {
    
    @Autowired
    private PosterRepository posterRepository;
    
    public List<PosterDTO> getAllPosters() {
        return posterRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<PosterDTO> getPostersByCategory(String category) {
        return posterRepository.findByCategory(category).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<PosterDTO> searchPosters(String query) {
        return posterRepository.searchByTitle(query).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
  // In PosterService.java
public List<PosterDTO> searchPostersByCategory(String category, String query) {
    // Use the derived query method
    return posterRepository.findByCategoryAndTitleContainingIgnoreCase(category, query).stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
}

    
    public Optional<PosterDTO> getPosterById(Long id) {
        return posterRepository.findById(id)
                .map(this::convertToDTO);
    }
    
    private PosterDTO convertToDTO(Poster poster) {
        PosterDTO dto = new PosterDTO();
        dto.setId(poster.getId());
        dto.setTitle(poster.getTitle());
        dto.setDescription(poster.getDescription());
        dto.setImageUrl(poster.getImageUrl());
        dto.setCategory(poster.getCategory());
        dto.setPrice(poster.getPrice());
        dto.setInStock(poster.getInStock());
        return dto;
    }
}