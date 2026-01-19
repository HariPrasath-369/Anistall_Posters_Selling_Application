package com.example.backendproject.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.backendproject.entity.Polaroid;

@Repository
public interface PolaroidRepository extends JpaRepository<Polaroid, Long> {
    
    List<Polaroid> findByCategory(String category);
    
    @Query("SELECT p FROM Polaroid p WHERE LOWER(p.title) LIKE LOWER(CONCAT('%', :query, '%'))")
    List<Polaroid> searchByTitle(@Param("query") String query);
    
    @Query("SELECT p FROM Polaroid p WHERE p.category = :category AND LOWER(p.title) LIKE LOWER(CONCAT('%', :query, '%'))")
    List<Polaroid> searchByCategoryAndTitle(@Param("category") String category, @Param("query") String query);
}