// frontend/src/pages/About.js
import React from 'react';

const About = () => {
  return (
    <div className="row">
      <div className="col-12">
        <div className="card">
          <div className="card-body">
            <h1 className="card-title mb-4">About Posters & Polaroids</h1>
            
            <div className="mb-5">
              <h3>Our Story</h3>
              <p>
                Posters & Polaroids was founded in 2023 with a simple mission: 
                to bring high-quality, affordable art to fans of anime, movies, 
                and TV series worldwide. What started as a small passion project 
                has grown into a thriving community of art enthusiasts.
              </p>
            </div>
            
            <div className="mb-5">
              <h3>Our Products</h3>
              <p>
                We specialize in two main product lines:
              </p>
              <ul>
                <li>
                  <strong>Posters:</strong> High-quality prints on premium paper, 
                  perfect for decorating your room, office, or gaming space.
                </li>
                <li>
                  <strong>Polaroids:</strong> Unique instant-style photos that capture 
                  memorable moments from your favorite shows and movies.
                </li>
              </ul>
              <p>
                All our products are printed using archival-quality inks and 
                materials to ensure they stand the test of time.
              </p>
            </div>
            
            <div className="mb-5">
              <h3>Our Commitment</h3>
              <p>
                We're committed to:
              </p>
              <ul>
                <li><strong>Quality:</strong> Using only the best materials and printing techniques</li>
                <li><strong>Customer Service:</strong> Providing exceptional support and quick shipping</li>
                <li><strong>Community:</strong> Supporting fan art and collaborating with artists</li>
                <li><strong>Sustainability:</strong> Using eco-friendly packaging and materials where possible</li>
              </ul>
            </div>
            
            <div className="mb-5">
              <h3>Meet Our Team</h3>
              <div className="row">
                <div className="col-md-4 mb-3">
                  <div className="card">
                    <div className="card-body text-center">
                      <div className="rounded-circle bg-secondary mx-auto d-flex align-items-center justify-content-center mb-3" 
                           style={{ width: '100px', height: '100px' }}>
                        <span className="h3 text-white">H</span>
                      </div>
                      <h5>Hari</h5>
                      <p className="text-muted">Founder & CEO</p>
                    </div>
                  </div>
                </div>
                
                <div className="col-md-4 mb-3">
                  <div className="card">
                    <div className="card-body text-center">
                      <div className="rounded-circle bg-secondary mx-auto d-flex align-items-center justify-content-center mb-3" 
                           style={{ width: '100px', height: '100px' }}>
                        <span className="h3 text-white">D</span>
                      </div>
                      <h5>Design Team</h5>
                      <p className="text-muted">Creative Directors</p>
                    </div>
                  </div>
                </div>
                
                <div className="col-md-4 mb-3">
                  <div className="card">
                    <div className="card-body text-center">
                      <div className="rounded-circle bg-secondary mx-auto d-flex align-items-center justify-content-center mb-3" 
                           style={{ width: '100px', height: '100px' }}>
                        <span className="h3 text-white">C</span>
                      </div>
                      <h5>Customer Support</h5>
                      <p className="text-muted">Help & Assistance</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;