// frontend/src/pages/Posters.js
import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../component/ProductCard';

const Posters = () => {
  const [posters, setPosters] = useState([]);
  const [filteredPosters, setFilteredPosters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  const categories = ['All', 'Anime', 'Movies', 'Series'];

  const fetchPosters = useCallback(async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/posters');
      if (response.data.success) {
        setPosters(response.data.posters);
        setFilteredPosters(response.data.posters);
      }
    } catch (error) {
      console.error('Error fetching posters:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosters();
  }, [fetchPosters]);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const search = searchParams.get('search');
    if (search) {
      setSearchQuery(search);
      handleSearch(search);
    }
  }, [location.search]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    
    if (category === 'All') {
      setFilteredPosters(posters);
    } else {
      const filtered = posters.filter(poster => 
        poster.category.toLowerCase() === category.toLowerCase()
      );
      setFilteredPosters(filtered);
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
        response = await axios.get(`http://localhost:8080/api/posters/search?query=${query}`);
      } else {
        response = await axios.get(`http://localhost:8080/api/posters/search?query=${query}`);
      }
      
      if (response.data.success) {
        setFilteredPosters(response.data.posters);
      }
    } catch (error) {
      console.error('Error searching posters:', error);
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
      <h1 className="mb-4">Posters Collection</h1>
      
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
              placeholder="Search posters..."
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
        {filteredPosters.map(poster => (
          <div key={poster.id} className="col">
            <ProductCard product={poster} type="poster" />
          </div>
        ))}
      </div>

      {filteredPosters.length === 0 && (
        <div className="text-center mt-5">
          <h3>No posters found</h3>
          <p>Try a different search or category</p>
        </div>
      )}
    </div>
  );
};

export default Posters;