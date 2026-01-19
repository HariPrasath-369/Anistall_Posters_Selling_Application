package com.example.backendproject.repository;
import java.util.Collection;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.backendproject.dto.PosterDTO;
import com.example.backendproject.entity.Poster;

@Repository
public interface PosterRepository extends JpaRepository<Poster, Long> {
    
 
    List<Poster> findByCategory(String category);
    
   
    @Query("SELECT p FROM Poster p WHERE LOWER(p.title) LIKE LOWER(CONCAT('%', :searchQuery, '%'))")
    List<Poster> searchByTitle(@Param("searchQuery") String searchQuery);
    
    @Query("SELECT p FROM Poster p WHERE p.category = :category AND LOWER(p.title) LIKE LOWER(CONCAT('%', :searchQuery, '%'))")
    List<Poster> findByCategoryAndTitleContainingIgnoreCase(
        @Param("category") String category, 
        @Param("searchQuery") String searchQuery
    );

    Collection<PosterDTO> searchByCategoryAndTitle(String category, String query);
    
}