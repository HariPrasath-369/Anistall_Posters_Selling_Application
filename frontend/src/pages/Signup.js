// // frontend/src/pages/Signup.js
// import React, { useState } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// const Signup = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phoneNumber: '',
//     password: '',
//     confirmPassword: ''
//   });
  
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const { signup } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Pre-fill email if coming from login
//   React.useEffect(() => {
//     if (location.state?.email) {
//       setFormData(prev => ({ ...prev, email: location.state.email }));
//     }
//   }, [location.state]);

//   const validateForm = () => {
//     const newErrors = {};
    
//     // Name validation
//     if (!formData.name.trim() || formData.name.length < 2) {
//       newErrors.name = 'Name must be at least 2 characters';
//     }
    
//     // Email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(formData.email)) {
//       newErrors.email = 'Please enter a valid email address';
//     }
    
//     // Phone validation
//     const phoneRegex = /^[+]?[0-9]{10,15}$/;
//     if (!phoneRegex.test(formData.phoneNumber)) {
//       newErrors.phoneNumber = 'Please enter a valid phone number (10-15 digits)';
//     }
    
//     // Password validation
//     if (formData.password.length < 6) {
//       newErrors.password = 'Password must be at least 6 characters';
//     }
    
//     // Confirm password validation
//     if (formData.password !== formData.confirmPassword) {
//       newErrors.confirmPassword = 'Passwords do not match';
//     }
    
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!validateForm()) {
//       return;
//     }
    
//     setLoading(true);
    
//     const result = await signup(formData);
    
//     if (result.success) {
//       navigate('/');
//     } else {
//       setErrors({ submit: result.message });
//     }
    
//     setLoading(false);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
    
//     // Clear error for this field when user starts typing
//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: '' }));
//     }
//   };

//   return (
//     <div className="row justify-content-center">
//       <div className="col-md-6">
//         <div className="card">
//           <div className="card-body">
//             <h2 className="card-title text-center mb-4">Create Account</h2>
            
//             {errors.submit && (
//               <div className="alert alert-danger">{errors.submit}</div>
//             )}
            
//             <form onSubmit={handleSubmit}>
//               <div className="mb-3">
//                 <label className="form-label">Full Name</label>
//                 <input
//                   type="text"
//                   className={`form-control ${errors.name ? 'is-invalid' : ''}`}
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                 />
//                 {errors.name && (
//                   <div className="invalid-feedback">{errors.name}</div>
//                 )}
//               </div>
              
//               <div className="mb-3">
//                 <label className="form-label">Email Address</label>
//                 <input
//                   type="email"
//                   className={`form-control ${errors.email ? 'is-invalid' : ''}`}
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                 />
//                 {errors.email && (
//                   <div className="invalid-feedback">{errors.email}</div>
//                 )}
//               </div>
              
//               <div className="mb-3">
//                 <label className="form-label">Phone Number</label>
//                 <input
//                   type="tel"
//                   className={`form-control ${errors.phoneNumber ? 'is-invalid' : ''}`}
//                   name="phoneNumber"
//                   value={formData.phoneNumber}
//                   onChange={handleChange}
//                   required
//                 />
//                 {errors.phoneNumber && (
//                   <div className="invalid-feedback">{errors.phoneNumber}</div>
//                 )}
//               </div>
              
//               <div className="mb-3">
//                 <label className="form-label">Password</label>
//                 <input
//                   type="password"
//                   className={`form-control ${errors.password ? 'is-invalid' : ''}`}
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   required
//                 />
//                 {errors.password && (
//                   <div className="invalid-feedback">{errors.password}</div>
//                 )}
//               </div>
              
//               <div className="mb-4">
//                 <label className="form-label">Confirm Password</label>
//                 <input
//                   type="password"
//                   className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
//                   name="confirmPassword"
//                   value={formData.confirmPassword}
//                   onChange={handleChange}
//                   required
//                 />
//                 {errors.confirmPassword && (
//                   <div className="invalid-feedback">{errors.confirmPassword}</div>
//                 )}
//               </div>
              
//               <div className="d-grid">
//                 <button 
//                   type="submit" 
//                   className="btn btn-primary"
//                   disabled={loading}
//                 >
//                   {loading ? 'Creating Account...' : 'Sign Up'}
//                 </button>
//               </div>
//             </form>
            
//             <div className="text-center mt-3">
//               <p>
//                 Already have an account?{' '}
//                 <button 
//                   className="btn btn-link p-0"
//                   onClick={() => navigate('/')}
//                 >
//                   Login
//                 </button>
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Signup;