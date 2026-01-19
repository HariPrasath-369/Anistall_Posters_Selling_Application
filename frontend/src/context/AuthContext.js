// // frontend/src/context/AuthContext.js
// import React, { createContext, useState, useContext, useEffect } from 'react';
// import axios from 'axios';

// const AuthContext = createContext({});

// export const useAuth = () => useContext(AuthContext);

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     const userId = localStorage.getItem('userId');
    
//     if (token && userId) {
//       fetchUser(userId);
//     } else {
//       setLoading(false);
//     }
//   }, []);

//   const fetchUser = async (userId) => {
//     try {
//       const response = await axios.get(`http://localhost:8080/api/auth/user/${userId}`);
//       if (response.data.success) {
//         setUser(response.data.user);
//         setIsAuthenticated(true);
//       }
//     } catch (error) {
//       console.error('Error fetching user:', error);
//       localStorage.removeItem('token');
//       localStorage.removeItem('userId');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const login = async (email, password) => {
//     try {
//       const response = await axios.post('http://localhost:8080/api/auth/login', {
//         email,
//         password
//       });

//       if (response.data.success) {
//         localStorage.setItem('userId', response.data.userId);
//         setUser(response.data.user);
//         setIsAuthenticated(true);
//         return { success: true, data: response.data };
//       } else {
//         return { 
//           success: false, 
//           message: response.data.message,
//           redirectToSignup: response.data.redirectToSignup 
//         };
//       }
//     } catch (error) {
//       return { 
//         success: false, 
//         message: error.response?.data?.message || 'Login failed' 
//       };
//     }
//   };

//   const signup = async (userData) => {
//     try {
//       const response = await axios.post('http://localhost:8080/api/auth/sign', userData);

//       if (response.data.success) {
//         localStorage.setItem('userId', response.data.userId);
//         setUser(response.data.user);
//         setIsAuthenticated(true);
//         return { success: true, data: response.data };
//       } else {
//         return { success: false, message: response.data.message };
//       }
//     } catch (error) {
//       return { 
//         success: false, 
//         message: error.response?.data?.message || 'Signup failed' 
//       };
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('userId');
//     setUser(null);
//     setIsAuthenticated(false);
//   };

//   return (
//     <AuthContext.Provider value={{
//       user,
//       isAuthenticated,
//       loading,
//       login,
//       signup,
//       logout
//     }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };