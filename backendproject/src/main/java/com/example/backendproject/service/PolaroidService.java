// backend/src/main/java/com/posterspolaroids/service/PolaroidService.java
package com.example.backendproject.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.backendproject.dto.PosterDTO;
import com.example.backendproject.entity.Polaroid;
import com.example.backendproject.repository.PolaroidRepository;

@Service
public class PolaroidService {
    
    @Autowired
    private PolaroidRepository polaroidRepository;
    
    public List<PosterDTO> getAllPolaroids() {
        return polaroidRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<PosterDTO> getPolaroidsByCategory(String category) {
        return polaroidRepository.findByCategory(category).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<PosterDTO> searchPolaroids(String query) {
        return polaroidRepository.searchByTitle(query).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<PosterDTO> searchPolaroidsByCategory(String category, String query) {
        return polaroidRepository.searchByCategoryAndTitle(category, query).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    
    public Optional<PosterDTO> getPolaroidById(Long id) {
        return polaroidRepository.findById(id)
                .map(this::convertToDTO);
    }
    
    private PosterDTO convertToDTO(Polaroid polaroid) {
        PosterDTO dto = new PosterDTO();
        dto.setId(polaroid.getId());
        dto.setTitle(polaroid.getTitle());
        dto.setDescription(polaroid.getDescription());
        dto.setImageUrl(polaroid.getImageUrl());
        dto.setCategory(polaroid.getCategory());
        dto.setPrice(polaroid.getPrice());
        dto.setInStock(polaroid.getInStock());
        return dto;
    }
}