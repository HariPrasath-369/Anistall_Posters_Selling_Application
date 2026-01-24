// frontend/src/pages/Account.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
// Remove the CSS import or create the file

const Account = () => {
  const { user, isAuthenticated } = useAuth();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Try to get from context first
    if (user) {
      setUserData(user);
    } else {
      // Fallback to session storage
      const storedUser = sessionStorage.getItem('user');
      if (storedUser) {
        setUserData(JSON.parse(storedUser));
      }
    }
    setLoading(false);
  }, [user]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated && !userData) {
    return (
      <div className="container mt-5">
        <div className="alert alert-warning">
          Please login to view your account details.
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h1 className="mb-4">My Account</h1>
      
      <div className="row">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Personal Information</h5>
            </div>
            <div className="card-body">
              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="form-label fw-bold">Name</label>
                  <div className="form-control-plaintext border rounded p-2">
                    {userData?.name || 'Not provided'}
                  </div>
                </div>
                
                <div className="col-md-6">
                  <label className="form-label fw-bold">Email</label>
                  <div className="form-control-plaintext border rounded p-2">
                    {userData?.email || sessionStorage.getItem('userEmail') || 'Not provided'}
                  </div>
                </div>
              </div>
              
              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="form-label fw-bold">Phone Number</label>
                  <div className="form-control-plaintext border rounded p-2">
                    {userData?.phoneNumber || 'Not provided'}
                  </div>
                </div>
                
                <div className="col-md-6">
                  <label className="form-label fw-bold">User ID</label>
                  <div className="form-control-plaintext border rounded p-2">
                    {userData?.id || sessionStorage.getItem('userId') || 'Not available'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="card">
            <div className="card-header bg-info text-white">
              <h5 className="mb-0">Session Information</h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <strong>Email from session:</strong> 
                <div className="text-truncate">
                  {sessionStorage.getItem('userEmail') || 'Not set'}
                </div>
              </div>
              <div className="mb-3">
                <strong>User ID from session:</strong> 
                <div>{sessionStorage.getItem('userId') || 'Not set'}</div>
              </div>
              <div className="mb-3">
                <strong>Authentication Status:</strong> 
                <div className={sessionStorage.getItem('isAuthenticated') === 'true' ? 'text-success' : 'text-danger'}>
                  {sessionStorage.getItem('isAuthenticated') === 'true' ? 'Authenticated' : 'Not Authenticated'}
                </div>
              </div>
              <div className="mb-3">
                <strong>Role:</strong> 
                <div>{sessionStorage.getItem('userRole') || sessionStorage.getItem('role') || 'User'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Display session storage details for debugging */}
      <div className="card mt-4">
        <div className="card-header bg-secondary text-white">
          <h5 className="mb-0">Debug Information</h5>
        </div>
        <div className="card-body">
          <p><strong>Full sessionStorage contents:</strong></p>
          <pre className="bg-light p-3 rounded">
            {JSON.stringify({
              userEmail: sessionStorage.getItem('userEmail'),
              userId: sessionStorage.getItem('userId'),
              isAuthenticated: sessionStorage.getItem('isAuthenticated'),
              userRole: sessionStorage.getItem('userRole'),
              role: sessionStorage.getItem('role'),
              user: sessionStorage.getItem('user')
            }, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default Account;