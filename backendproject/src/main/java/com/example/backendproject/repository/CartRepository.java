package com.example.backendproject.repository;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.example.backendproject.entity.Cart;
// import java.util.Optional;

@Repository
public interface CartRepository extends JpaRepository<Cart, Long> {
    
    List<Cart> findByUserId(Long userId);
    
    // Find by user ID and item details
    Cart findByUserIdAndPosterId(Long userId, Long posterId);
    
    Cart findByUserIdAndPolaroidId(Long userId, Long polaroidId);
    
    // Alternative: Find by item type
    @Query("SELECT c FROM Cart c WHERE c.user.id = :userId AND " +
           "(:itemType = 'poster' AND c.poster.id IS NOT NULL) OR " +
           "(:itemType = 'polaroid' AND c.polaroid.id IS NOT NULL)")
    List<Cart> findByUserIdAndItemType(@Param("userId") Long userId, @Param("itemType") String itemType);
    
    // Find specific cart item
    @Query("SELECT c FROM Cart c WHERE c.user.id = :userId AND " +
           "(c.poster.id = :itemId OR c.polaroid.id = :itemId)")
    List<Cart> findByUserIdAndItemId(@Param("userId") Long userId, @Param("itemId") Long itemId);
    
    // Delete methods
    @Modifying
    @Transactional
    @Query("DELETE FROM Cart c WHERE c.user.id = :userId AND c.poster.id = :itemId")
    void deleteByUserIdAndPosterId(@Param("userId") Long userId, @Param("itemId") Long itemId);
    
    @Modifying
    @Transactional
    @Query("DELETE FROM Cart c WHERE c.user.id = :userId AND c.polaroid.id = :itemId")
    void deleteByUserIdAndPolaroidId(@Param("userId") Long userId, @Param("itemId") Long itemId);
    
    @Modifying
    @Transactional
    @Query("DELETE FROM Cart c WHERE c.user.id = :userId")
    void deleteByUserId(@Param("userId") Long userId);
    
    @Modifying
    @Transactional
    @Query("DELETE FROM Cart c WHERE c.id = :cartId")
    void deleteByCartId(@Param("cartId") Long cartId);
}