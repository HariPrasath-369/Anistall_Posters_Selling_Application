// frontend/src/pages/Polaroids.js
import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import axios from 'axios';
import ProductCard from '../component/ProductCard';
import './Polaroid.css';

const Polaroids = () => {
  const [polaroids, setPolaroids] = useState([]);
  const [filteredPolaroids, setFilteredPolaroids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(10); 
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loaderRef = useRef(null);
  const observerRef = useRef(null);

  const categories = ['All', 'Anime', 'Movies', 'Series'];

  const fetchPolaroids = useCallback(async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/polaroids');
      if (response.data.success) {
        setPolaroids(response.data.polaroids);
        setFilteredPolaroids(response.data.polaroids);
      }
    } catch (error) {
      console.error('Error fetching polaroids:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPolaroids();
  }, [fetchPolaroids]);
  useEffect(() => {
    if (!loaderRef.current) return;

    const options = {
      root: null,
      rootMargin: '100px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      const target = entries[0];
      if (target.isIntersecting && !isLoadingMore && visibleCount < filteredPolaroids.length) {
        loadMoreItems();
      }
    }, options);

    observer.observe(loaderRef.current);
    observerRef.current = observer;

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [filteredPolaroids.length, isLoadingMore, visibleCount]);

  useEffect(() => {
    setVisibleCount(10);
    if (observerRef.current && loaderRef.curreent) {
      observerRef.current.disconnect();
      observerRef.current.observe(loaderRef.current);
    }
  }, [filteredPolaroids]);

  const loadMoreItems = () => {
    setIsLoadingMore(true);
    
    setTimeout(() => {
      setVisibleCount(prev => Math.min(prev + 10, filteredPolaroids.length));
      setIsLoadingMore(false);
    }, 300);
  };

  const visiblePolaroids = useMemo(() => {
    return filteredPolaroids.slice(0, visibleCount);
  }, [filteredPolaroids, visibleCount]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    
    if (category === 'All') {
      setFilteredPolaroids(polaroids);
    } else {
      const filtered = polaroids.filter(polaroid => 
        polaroid.category.toLowerCase() === category.toLowerCase()
      );
      setFilteredPolaroids(filtered);
    }
    
    setSearchQuery('');
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);
    
    if (!query.trim()) {
      handleCategoryChange(selectedCategory);
      return;
    }

    try {
      let response;
      if (selectedCategory === 'All') {
        response = await axios.get(`http://localhost:8080/api/polaroids/search?query=${query}`);
      } else {
        response = await axios.get(`http://localhost:8080/api/polaroids/search?query=${query}`);
      }
      
      if (response.data.success) {
        setFilteredPolaroids(response.data.polaroids);
      }
    } catch (error) {
      console.error('Error searching polaroids:', error);
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-4">Polaroids Collection</h1>
      
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="btn-group" role="group">
            {categories.map(category => (
              <button
                key={category}
                type="button"
                className={`btn ${selectedCategory === category ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Search polaroids..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
            />
            <button className="btn btn-outline-secondary" type="button">
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-5 g-4">
        {visiblePolaroids.map(polaroid => (
          <div key={polaroid.id} className="col">
            <ProductCard product={polaroid} type="polaroid" />
          </div>
        ))}
      </div>

      {visibleCount < filteredPolaroids.length && (
        <div ref={loaderRef} className="text-center my-4">
          {isLoadingMore ? (
            <div className="spinner-border spinner-border-sm" role="status">
              <span className="visually-hidden">Loading more...</span>
            </div>
          ) : (
            <button 
              className="btn btn-outline-primary"
              onClick={loadMoreItems}
            >
              Load More
            </button>
          )}
        </div>
      )}

      {filteredPolaroids.length === 0 && (
        <div className="text-center mt-5">
          <h3>No polaroids found</h3>
          <p>Try a different search or category</p>
        </div>
      )}

      {visibleCount >= filteredPolaroids.length && filteredPolaroids.length > 0 && (
        <div className="text-center my-4 text-muted">
          <small>All polaroids loaded ({filteredPolaroids.length} items)</small>
        </div>
      )}
    </div>
  );
};

export default Polaroids;