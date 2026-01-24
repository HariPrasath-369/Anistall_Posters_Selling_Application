// frontend/src/context/AuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await axios.get('http://localhost:8080/api/auth/me', {
          withCredentials: true
        });
        
        if (response.data.success) {
          const userData = response.data.user;
          setUser(userData);
          setIsAuthenticated(true);
          
          // Store in session storage
          sessionStorage.setItem('user', JSON.stringify(userData));
          sessionStorage.setItem('isAuthenticated', 'true');
          sessionStorage.setItem('userEmail', userData.email);
          sessionStorage.setItem('userId', userData.id.toString());
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        clearAuthStorage();
      } finally {
        setLoading(false);
      }
    };
    
    checkAuth();
  }, []);

  const clearAuthStorage = () => {
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('isAuthenticated');
    sessionStorage.removeItem('userEmail');
    sessionStorage.removeItem('userId');
    sessionStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    setUser(null);
    setIsAuthenticated(false);
  };

  const login = async (email, password) => {
    try {
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        email,
        password
      }, {
        withCredentials: true
      });

      if (response.data.success) {
        // Get user details
        const userResponse = await axios.get('http://localhost:8080/api/auth/me', {
          withCredentials: true
        });
        
        if (userResponse.data.success) {
          const userData = userResponse.data.user;
          setUser(userData);
          setIsAuthenticated(true);
          
          // Store in both local and session storage
          localStorage.setItem('userId', userData.id.toString());
          
          // Store in session storage
          sessionStorage.setItem('user', JSON.stringify(userData));
          sessionStorage.setItem('isAuthenticated', 'true');
          sessionStorage.setItem('userEmail', userData.email);
          sessionStorage.setItem('userId', userData.id.toString());
          
          return { success: true, user: userData };
        }
      } else {
        return { 
          success: false, 
          message: response.data.message,
          redirectToSignup: response.data.redirectToSignup 
        };
      }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    }
  };

  const signup = async (userData) => {
    try {
      const response = await axios.post('http://localhost:8080/api/auth/signup', userData, {
        withCredentials: true
      });

      if (response.data.success) {
        const userResponse = await axios.get('http://localhost:8080/api/auth/me', {
          withCredentials: true
        });
        
        if (userResponse.data.success) {
          const userData = userResponse.data.user;
          setUser(userData);
          setIsAuthenticated(true);
          
          // Store in both local and session storage
          localStorage.setItem('userId', userData.id.toString());
          
          // Store in session storage
          sessionStorage.setItem('user', JSON.stringify(userData));
          sessionStorage.setItem('isAuthenticated', 'true');
          sessionStorage.setItem('userEmail', userData.email);
          sessionStorage.setItem('userId', userData.id.toString());
          if (userData.role) {
            sessionStorage.setItem('userRole', userData.role);
          }
          
          return { success: true, user: userData };
        }
      } else {
        return { success: false, message: response.data.message };
      }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Signup failed' 
      };
    }
  };

  const logout = async () => {
    try {
      await axios.post('http://localhost:8080/api/auth/logout', {}, {
        withCredentials: true
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      clearAuthStorage();
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      loading,
      login,
      signup,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};