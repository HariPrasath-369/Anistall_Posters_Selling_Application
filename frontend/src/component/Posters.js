// import { useState, useEffect, useRef, useCallback } from 'react';
// import axios from 'axios';
// import './posters.css';

// const Posters = () => {
//   // State for posts and pagination
//   const [posts, setPosts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [loadingMore, setLoadingMore] = useState(false);
//   const [error, setError] = useState(null);
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [hasMore, setHasMore] = useState(true);
  
//   // Filter states
//   const [selectedCategory, setSelectedCategory] = useState('all');
//   const [sortBy, setSortBy] = useState('newest');
//   const [priceRange, setPriceRange] = useState([0, 100]);
//   const [availableCategories, setAvailableCategories] = useState([]);
  
//   const observerRef = useRef();
//   const lastPostRef = useRef();
//   const loadingRef = useRef(false);

//   // Fetch posts from backend with error handling
//   const fetchPosts = useCallback(async (pageNum, reset = false) => {
//     // Prevent multiple simultaneous requests
//     if (loadingRef.current) return;
    
//     try {
//       loadingRef.current = true;
      
//       if (reset) {
//         setLoading(true);
//       } else {
//         setLoadingMore(true);
//       }
      
//       setError(null);

//       const response = await axios.get('YOUR_BACKEND_API_ENDPOINT/posts', {
//         params: {
//           page: pageNum,
//           limit: 20, // 4 columns × 5 rows = 20 posts per page
//           category: selectedCategory !== 'all' ? selectedCategory : undefined,
//           sort: sortBy,
//           minPrice: priceRange[0],
//           maxPrice: priceRange[1]
//         },
//         timeout: 10000 // 10 second timeout
//       });

//       const { data, total, currentPage, totalPages: pages } = response.data;

//       if (reset) {
//         setPosts(data);
//       } else {
//         setPosts(prev => [...prev, ...data]);
//       }

//       setTotalPages(pages);
//       setPage(currentPage);
//       setHasMore(currentPage < pages);
      
//       // Fetch categories on first load
//       if (pageNum === 1) {
//         fetchCategories();
//       }

//     } catch (err) {
//       let errorMessage = 'Failed to load posts. ';
      
//       if (axios.isAxiosError(err)) {
//         if (err.code === 'ECONNABORTED') {
//           errorMessage += 'Request timed out. Please try again.';
//         } else if (err.response) {
//           // Server responded with error status
//           switch (err.response.status) {
//             case 404:
//               errorMessage += 'Posts not found.';
//               break;
//             case 500:
//               errorMessage += 'Server error. Please try again later.';
//               break;
//             case 401:
//               errorMessage += 'Authentication required.';
//               break;
//             case 403:
//               errorMessage += 'Access forbidden.';
//               break;
//             default:
//               errorMessage += `Error: ${err.response.status}`;
//           }
//         } else if (err.request) {
//           // Request was made but no response
//           errorMessage += 'No response from server. Check your connection.';
//         } else {
//           errorMessage += err.message;
//         }
//       } else {
//         errorMessage += 'An unexpected error occurred.';
//       }
      
//       setError(errorMessage);
//       console.error('Error fetching posts:', err);
      
//     } finally {
//       loadingRef.current = false;
//       setLoading(false);
//       setLoadingMore(false);
//     }
//   }, [selectedCategory, sortBy, priceRange]);

//   // Fetch available categories
//   const fetchCategories = async () => {
//     try {
//       const response = await axios.get('YOUR_BACKEND_API_ENDPOINT/categories', {
//         timeout: 5000
//       });
//       setAvailableCategories(['all', ...response.data.categories]);
//     } catch (err) {
//       console.error('Error fetching categories:', err);
//       // Use default categories if API fails
//       setAvailableCategories(['all', 'anime', 'movies', 'games', 'nature', 'abstract']);
//     }
//   };

//   // Initial fetch
//   useEffect(() => {
//     fetchPosts(1, true);
//   }, [fetchPosts]);

//   // Observer for infinite scroll
//   useEffect(() => {
//     if (loading || loadingMore || !hasMore) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         if (entries[0].isIntersecting && !loadingRef.current) {
//           const nextPage = page + 1;
//           setPage(nextPage);
//           fetchPosts(nextPage);
//         }
//       },
//       { threshold: 0.1, rootMargin: '100px' }
//     );

//     if (lastPostRef.current) {
//       observer.observe(lastPostRef.current);
//     }

//     return () => {
//       if (lastPostRef.current) {
//         observer.unobserve(lastPostRef.current);
//       }
//     };
//   }, [loading, loadingMore, hasMore, page, fetchPosts]);

//   // Handle filter changes
//   const handleFilterChange = () => {
//     setPage(1);
//     fetchPosts(1, true);
//   };

//   // Reset all filters
//   const handleResetFilters = () => {
//     setSelectedCategory('all');
//     setSortBy('newest');
//     setPriceRange([0, 100]);
//     setPage(1);
//     // Trigger fetch after resetting states
//     setTimeout(() => fetchPosts(1, true), 0);
//   };

//   // Handle manual pagination
//   const handlePageChange = (newPage) => {
//     if (newPage < 1 || newPage > totalPages || newPage === page) return;
    
//     setPage(newPage);
//     fetchPosts(newPage, true);
    
//     // Scroll to top when changing pages manually
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   // Render skeleton loaders
//   const renderSkeletons = () => {
//     return Array.from({ length: 20 }).map((_, index) => (
//       <div key={`skeleton-${index}`} className="post-card skeleton">
//         <div className="post-image-container skeleton-image"></div>
//         <div className="post-info">
//           <div className="skeleton-title"></div>
//           <div className="skeleton-text"></div>
//           <div className="skeleton-meta"></div>
//           <div className="skeleton-actions"></div>
//         </div>
//       </div>
//     ));
//   };

//   return (
//     <div className="poster-collection-page">
//       {/* HEADER WITH FILTER BAR */}
//       <header className="collection-header">
//         <div className="header-content">
//           <div className="header-left">
//             <h1 className="collection-title">Poster Collection</h1>
//             <p className="collection-subtitle">
//               Browse our curated collection of premium posters
//               {posts.length > 0 && ` • ${posts.length}+ items`}
//             </p>
//           </div>
          
//           {/* FILTER BAR - TOP RIGHT */}
//           <div className="filter-bar">
//             <div className="filter-group">
//               <label htmlFor="category-filter" className="filter-label">
//                 Category:
//               </label>
//               <select
//                 id="category-filter"
//                 value={selectedCategory}
//                 onChange={(e) => {
//                   setSelectedCategory(e.target.value);
//                   handleFilterChange();
//                 }}
//                 className="filter-select"
//                 disabled={loading}
//               >
//                 {availableCategories.map(category => (
//                   <option key={category} value={category}>
//                     {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="filter-group">
//               <label htmlFor="sort-filter" className="filter-label">
//                 Sort by:
//               </label>
//               <select
//                 id="sort-filter"
//                 value={sortBy}
//                 onChange={(e) => {
//                   setSortBy(e.target.value);
//                   handleFilterChange();
//                 }}
//                 className="filter-select"
//                 disabled={loading}
//               >
//                 <option value="newest">Newest First</option>
//                 <option value="price-low">Price: Low to High</option>
//                 <option value="price-high">Price: High to Low</option>
//                 <option value="popular">Most Popular</option>
//                 <option value="rating">Highest Rated</option>
//               </select>
//             </div>

//             <div className="filter-group">
//               <label className="filter-label">
//                 Price: ${priceRange[0]} - ${priceRange[1]}
//               </label>
//               <div className="price-slider">
//                 <input
//                   type="range"
//                   min="0"
//                   max="100"
//                   value={priceRange[0]}
//                   onChange={(e) => {
//                     const newMin = parseInt(e.target.value);
//                     if (newMin <= priceRange[1]) {
//                       setPriceRange([newMin, priceRange[1]]);
//                     }
//                   }}
//                   onMouseUp={handleFilterChange}
//                   onTouchEnd={handleFilterChange}
//                   className="slider"
//                   disabled={loading}
//                 />
//                 <input
//                   type="range"
//                   min="0"
//                   max="100"
//                   value={priceRange[1]}
//                   onChange={(e) => {
//                     const newMax = parseInt(e.target.value);
//                     if (newMax >= priceRange[0]) {
//                       setPriceRange([priceRange[0], newMax]);
//                     }
//                   }}
//                   onMouseUp={handleFilterChange}
//                   onTouchEnd={handleFilterChange}
//                   className="slider"
//                   disabled={loading}
//                 />
//               </div>
//             </div>

//             <button
//               onClick={handleResetFilters}
//               className="reset-filters-btn"
//               disabled={loading}
//             >
//               Reset Filters
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* MAIN CONTENT */}
//       <main className="collection-main">
//         {error && (
//           <div className="error-container">
//             <div className="error-message">
//               <span className="error-icon">⚠️</span>
//               <p>{error}</p>
//               <button
//                 onClick={() => fetchPosts(1, true)}
//                 className="retry-btn"
//               >
//                 Retry
//               </button>
//             </div>
//           </div>
//         )}

//         {/* POSTS GRID - 4 CARDS PER ROW */}
//         <div className="posts-grid-container">
//           {loading && posts.length === 0 ? (
//             <div className="posts-grid">
//               {renderSkeletons()}
//             </div>
//           ) : posts.length > 0 ? (
//             <>
//               <div className="posts-grid">
//                 {posts.map((post, index) => (
//                   <div
//                     key={post.id || index}
//                     className="post-card"
//                     ref={index === posts.length - 1 ? lastPostRef : null}
//                   >
//                     {/* Lazy loaded image */}
//                     <div className="post-image-container">
//                       <img
//                         src={post.imageUrl || 'https://via.placeholder.com/300x400'}
//                         alt={post.title}
//                         className="post-image"
//                         loading="lazy"
//                         onError={(e) => {
//                           e.target.src = 'https://via.placeholder.com/300x400';
//                           e.target.alt = 'Image failed to load';
//                         }}
//                       />
//                       {post.isNew && <span className="new-badge">NEW</span>}
//                       {post.discount && (
//                         <span className="discount-badge">-{post.discount}%</span>
//                       )}
//                     </div>

//                     <div className="post-info">
//                       <div className="post-category-tag">
//                         {post.category || 'Uncategorized'}
//                       </div>
//                       <h3 className="post-title">{post.title || 'Untitled Poster'}</h3>
//                       <p className="post-description">
//                         {post.description || 'No description available'}
//                       </p>

//                       <div className="post-meta">
//                         <div className="price-section">
//                           {post.originalPrice && post.originalPrice > post.price ? (
//                             <>
//                               <span className="original-price">
//                                 ${post.originalPrice.toFixed(2)}
//                               </span>
//                               <span className="current-price">
//                                 ${post.price.toFixed(2)}
//                               </span>
//                             </>
//                           ) : (
//                             <span className="current-price">
//                               ${(post.price || 0).toFixed(2)}
//                             </span>
//                           )}
//                         </div>
//                         <div className="rating-section">
//                           <span className="stars">
//                             {'★'.repeat(Math.floor(post.rating || 0))}
//                             {'☆'.repeat(5 - Math.floor(post.rating || 0))}
//                           </span>
//                           <span className="rating-text">
//                             ({post.reviewCount || 0})
//                           </span>
//                         </div>
//                       </div>

//                       <div className="post-actions">
//                         <button className="quick-view-btn">Quick View</button>
//                         <button className="add-to-cart-btn">
//                           <span className="cart-icon">🛒</span> Add to Cart
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Loading more indicator */}
//               {loadingMore && (
//                 <div className="loading-more">
//                   <div className="spinner"></div>
//                   <p>Loading more posters...</p>
//                 </div>
//               )}

//               {/* No more posts */}
//               {!hasMore && posts.length > 0 && (
//                 <div className="end-of-results">
//                   <p>🎉 You've reached the end of our collection!</p>
//                   <button onClick={handleResetFilters} className="browse-more-btn">
//                     Browse All Posters
//                   </button>
//                 </div>
//               )}
//             </>
//           ) : (
//             <div className="no-results">
//               <div className="no-results-content">
//                 <span className="no-results-icon">🔍</span>
//                 <h3>No posters found</h3>
//                 <p>Try adjusting your filters or browse all categories</p>
//                 <button onClick={handleResetFilters} className="reset-filters-btn">
//                   Reset All Filters
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* PAGINATION CONTROLS */}
//         {!loading && posts.length > 0 && totalPages > 1 && (
//           <div className="pagination-controls">
//             <button
//               onClick={() => handlePageChange(page - 1)}
//               disabled={page === 1 || loadingMore}
//               className="pagination-btn prev-btn"
//             >
//               ← Previous
//             </button>

//             <div className="page-numbers">
//               {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
//                 let pageNum;
//                 if (totalPages <= 5) {
//                   pageNum = i + 1;
//                 } else if (page <= 3) {
//                   pageNum = i + 1;
//                 } else if (page >= totalPages - 2) {
//                   pageNum = totalPages - 4 + i;
//                 } else {
//                   pageNum = page - 2 + i;
//                 }

//                 return (
//                   <button
//                     key={pageNum}
//                     onClick={() => handlePageChange(pageNum)}
//                     className={`page-btn ${page === pageNum ? 'active' : ''}`}
//                     disabled={loadingMore}
//                   >
//                     {pageNum}
//                   </button>
//                 );
//               })}

//               {totalPages > 5 && page < totalPages - 2 && (
//                 <>
//                   <span className="ellipsis">...</span>
//                   <button
//                     onClick={() => handlePageChange(totalPages)}
//                     className="page-btn"
//                     disabled={loadingMore}
//                   >
//                     {totalPages}
//                   </button>
//                 </>
//               )}
//             </div>

//             <button
//               onClick={() => handlePageChange(page + 1)}
//               disabled={page === totalPages || loadingMore}
//               className="pagination-btn next-btn"
//             >
//               Next →
//             </button>
//           </div>
//         )}
//       </main>

//       {/* LOADING OVERLAY */}
//       {loading && posts.length === 0 && (
//         <div className="loading-overlay">
//           <div className="loading-content">
//             <div className="large-spinner"></div>
//             <p>Loading poster collection...</p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Posters;