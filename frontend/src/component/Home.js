import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './Home.css';

const Hom = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  
  const observerRef = useRef();
  const lastPostRef = useRef();

  const fetchPosts = async (pageNum) => {
    try {
      setLoading(true);
      const response = await axios.get('/api/posts', {
        params: {
          page: pageNum,
          limit: 5, // Only 5 cards at a time
          category: categoryFilter !== 'all' ? categoryFilter : undefined,
          search: searchTerm || undefined
        }
      });
      
      // Update state based on response
      if (pageNum === 1) {
        setPosts(response.data.posts);
      } else {
        setPosts(prev => [...prev, ...response.data.posts]);
      }
      
      setHasMore(response.data.hasMore);
      setError(null);
    } catch (err) {
      setError('Failed to fetch posts');
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchPosts(1);
  }, [categoryFilter, searchTerm]);

  // Observer for infinite scroll
  useEffect(() => {
    if (loading || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setPage(prev => {
            const nextPage = prev + 1;
            fetchPosts(nextPage);
            return nextPage;
          });
        }
      },
      { threshold: 0.5 }
    );

    if (lastPostRef.current) {
      observer.observe(lastPostRef.current);
    }

    return () => {
      if (lastPostRef.current) {
        observer.unobserve(lastPostRef.current);
      }
    };
  }, [loading, hasMore]);

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchPosts(1);
  };

  // Handle category change
  const handleCategoryChange = (category) => {
    setCategoryFilter(category);
    setPage(1);
  };

  return (
    <div className="posters-page">
      {/* TOP FULL WIDTH TEXTBOX/SEARCH BAR */}
      <div className="posts-header">
        <div className="header-content">
          <h1 className="page-title">Explore Our Collection</h1>
          <p className="page-subtitle">
            Discover amazing posters from various categories. Browse, search, and find your favorites.
          </p>
          
          {/* Search Box */}
          <form className="search-box" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search posters by title, description, or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-button">
              Search
            </button>
          </form>
        </div>
      </div>

      {/* CATEGORY FILTERS */}
      <div className="categories-bar">
        <div className="categories-container">
          <button 
            className={`category-btn ${categoryFilter === 'all' ? 'active' : ''}`}
            onClick={() => handleCategoryChange('all')}
          >
            All Posters
          </button>
          
          <button 
            className={`category-btn ${categoryFilter === 'anime' ? 'active' : ''}`}
            onClick={() => handleCategoryChange('anime')}
          >
            Anime
          </button>
          
          <button 
            className={`category-btn ${categoryFilter === 'movies' ? 'active' : ''}`}
            onClick={() => handleCategoryChange('movies')}
          >
            Movies
          </button>
          
          <button 
            className={`category-btn ${categoryFilter === 'games' ? 'active' : ''}`}
            onClick={() => handleCategoryChange('games')}
          >
            Games
          </button>
          
          <button 
            className={`category-btn ${categoryFilter === 'nature' ? 'active' : ''}`}
            onClick={() => handleCategoryChange('nature')}
          >
            Nature
          </button>
          
          <button 
            className={`category-btn ${categoryFilter === 'abstract' ? 'active' : ''}`}
            onClick={() => handleCategoryChange('abstract')}
          >
            Abstract
          </button>
        </div>
      </div>

      
      <div className="posts-container">
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="posts-grid">
          {posts.map((post, index) => (
            <div 
              key={post.id || index}
              className="post-card"
              ref={index === posts.length - 1 ? lastPostRef : null}
            >
              {/* Post Image */}
              <div className="post-image-container">
                <img 
                  src={post.imageUrl || 'https://via.placeholder.com/300x400'} 
                  alt={post.title}
                  className="post-image"
                  loading="lazy"
                />
                {post.category && (
                  <span className="post-category">{post.category}</span>
                )}
              </div>
              
              {/* Post Info */}
              <div className="post-info">
                <h3 className="post-title">
                  {post.title || 'Post Title'}
                </h3>
                <p className="post-description">
                  {post.description || 'Post description will appear here...'}
                </p>
                
                <div className="post-meta">
                  <span className="post-price">
                    ${post.price ? post.price.toFixed(2) : '0.00'}
                  </span>
                  <span className="post-rating">
                    ⭐ {post.rating || '4.5'}
                  </span>
                </div>
                
                <div className="post-actions">
                  <button className="view-btn">View Details</button>
                  <button className="cart-btn">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Loading Indicator */}
        {loading && (
          <div className="loading-indicator">
            <div className="spinner"></div>
            <p>Loading more posts...</p>
          </div>
        )}

        {/* No More Posts */}
        {!hasMore && posts.length > 0 && (
          <div className="end-message">
            <p>You've seen all posts in this category!</p>
          </div>
        )}

        {/* No Posts Found */}
        {!loading && posts.length === 0 && !error && (
          <div className="no-posts">
            <p>No posts found. Try a different search or category.</p>
          </div>
        )}
      </div>

      {/* PAGINATION CONTROLS (Optional - for manual navigation) */}
      <div className="pagination-controls">
        <button 
          className="pagination-btn"
          onClick={() => setPage(prev => Math.max(1, prev - 1))}
          disabled={page === 1 || loading}
        >
          &lt;
        </button>
        
        <span className="page-info">Page {page}</span>
        
        <button 
          className="pagination-btn"
          onClick={() => setPage(prev => prev + 1)}
          disabled={!hasMore || loading}
        >
          &gt;
        </button>
      </div>
    </div>
  );
};

export default Hom;