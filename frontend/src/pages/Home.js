// frontend/src/pages/Home.js
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import ProductCard from '../component/ProductCard';
import './Home.css';

const Home = () => {
  const [posters, setPosters] = useState([]);
  const [polaroids, setPolaroids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [postersPage, setPostersPage] = useState(1);
  const [polaroidsPage, setPolaroidsPage] = useState(1);
  const itemsPerPage = 5;

  const fetchPosters = useCallback(async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/posters');
      if (response.data.success) {
        setPosters(response.data.posters);
      }
    } catch (error) {
      console.error('Error fetching posters:', error);
    }
  }, []);

  const fetchPolaroids = useCallback(async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/polaroids');
      if (response.data.success) {
        setPolaroids(response.data.polaroids);
      }
    } catch (error) {
      console.error('Error fetching polaroids:', error);
    }
  }, []);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchPosters(), fetchPolaroids()]);
      setLoading(false);
    };
    
    loadData();
  }, [fetchPosters, fetchPolaroids]);

  const loadMorePosters = () => {
    setPostersPage(prev => prev + 1);
  };

  const loadMorePolaroids = () => {
    setPolaroidsPage(prev => prev + 1);
  };

  const visiblePosters = posters.slice(0, postersPage * itemsPerPage);
  const visiblePolaroids = polaroids.slice(0, polaroidsPage * itemsPerPage);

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
      {/* Posters Section */}
      <section className="mb-5">
        <h2 className="mb-4">Featured Posters</h2>
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-5 g-4">
          {visiblePosters.map(poster => (
            <div key={poster.id} className="col">
              <ProductCard product={poster} type="poster" />
            </div>
          ))}
        </div>
        
        {visiblePosters.length < posters.length && (
          <div className="text-center mt-4">
            <button className="btn btn-outline-primary" onClick={loadMorePosters}>
              Load More Posters
            </button>
          </div>
        )}
      </section>

      {/* Polaroids Section */}
      <section className="mb-5">
        <h2 className="mb-4">Featured Polaroids</h2>
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-5 g-4">
          {visiblePolaroids.map(polaroid => (
            <div key={polaroid.id} className="col">
              <ProductCard product={polaroid} type="polaroid" />
            </div>
          ))}
        </div>
        
        {visiblePolaroids.length < polaroids.length && (
          <div className="text-center mt-4">
            <button className="btn btn-outline-primary" onClick={loadMorePolaroids}>
              Load More Polaroids
            </button>
          </div>
        )}
      </section>

      {/* About Section */}
      <section className="bg-light p-5 rounded">
        <h2>About Us</h2>
        <p>
          Welcome to Posters & Polaroids! We offer a wide selection of high-quality posters 
          and polaroids from your favorite anime, movies, and TV series. Our collection 
          is carefully curated to bring you the best designs and moments captured in art form.
        </p>
        <p>
          Whether you're looking to decorate your room, office, or give a special gift, 
          you'll find something perfect in our collection. All our products are printed 
          on premium quality paper to ensure long-lasting vibrancy.
        </p>
      </section>
    </div>
  );
};

export default Home;