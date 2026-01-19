// frontend/src/pages/Account.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Account = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
    } else {
      setLoading(false);
    }
  }, [isAuthenticated, navigate]);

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
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="card">
          <div className="card-body">
            <h2 className="card-title mb-4">My Account</h2>
            
            <div className="row mb-4">
              <div className="col-md-4">
                <div className="text-center">
                  <div className="rounded-circle bg-secondary d-inline-flex align-items-center justify-content-center" 
                       style={{ width: '150px', height: '150px' }}>
                    <span className="display-4 text-white">
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="col-md-8">
                <div className="mb-3">
                  <label className="form-label text-muted">Full Name</label>
                  <p className="form-control-static h5">{user?.name}</p>
                </div>
                
                <div className="mb-3">
                  <label className="form-label text-muted">Email Address</label>
                  <p className="form-control-static h5">{user?.email}</p>
                </div>
                
                <div className="mb-3">
                  <label className="form-label text-muted">Phone Number</label>
                  <p className="form-control-static h5">{user?.phoneNumber}</p>
                </div>
                
                <div className="mb-3">
                  <label className="form-label text-muted">Member Since</label>
                  <p className="form-control-static">
                    {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="row">
              <div className="col-12">
                <h4 className="mb-3">Account Actions</h4>
                <div className="d-grid gap-2 d-md-flex">
                  <button className="btn btn-outline-primary">
                    Edit Profile
                  </button>
                  <button className="btn btn-outline-secondary">
                    Change Password
                  </button>
                  <button className="btn btn-outline-danger">
                    Delete Account
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;