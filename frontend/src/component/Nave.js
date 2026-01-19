// import React, { useState } from 'react';
// import {
//   Navbar,
//   Nav,
//   Button,
//   ButtonGroup,
//   Form,
//   FormControl,
//   Container
// } from 'react-bootstrap';
// import { connect } from 'react-redux';
// import { Link, useNavigate } from 'react-router-dom';
// import { logout } from '../actions/currentUser';
// import './nave.css';

// function Nave({ currentUser, logout }) {
//   const navigate = useNavigate();
//   const [searchTerm, setSearchTerm] = useState('');

//   const handleLogout = () => {
//     logout();
//     navigate('/');
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (searchTerm.trim()) {
//       navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
//       setSearchTerm('');
//     }
//   };

//   return (
//     <Navbar
//       expand="lg"
//       bg="dark"
//       variant="dark"
//       sticky="top"
//       className="simple-navbar py-2 px-3"
//     >
//       <Container fluid>
//         {/* BRAND */}
//         {/* <Navbar.Brand 
//           as={Link} 
//           to="/" 
//           className="brand-simple"
//         >
//           AniStall
//         </Navbar.Brand> */}

//         <Navbar.Toggle aria-controls="main-navbar" />

//         <Navbar.Collapse id="main-navbar" className="navbar-collapse-simple">
//           {/* MAIN NAV LINKS */}
//           <Nav className="me-auto align-items-center">
//             <Nav.Link 
//               as={Link} 
//               to="/" 
//               className="nav-link-simple"
//             >
//               AniStall
//             </Nav.Link>
            
//             <Nav.Link 
//               as={Link} 
//               to="/posters" 
//               className="nav-link-simple"
//             >
//               Posters
//             </Nav.Link>
            
//             <Nav.Link 
//               as={Link} 
//               to="/multiple-poster" 
//               className="nav-link-simple"
//             >
//               Multiple Poster
//             </Nav.Link>
            
//             <Nav.Link 
//               as={Link} 
//               to="/custom-poster" 
//               className="nav-link-simple"
//             >
//               Custom Poster
//             </Nav.Link>
            
//             <Nav.Link 
//               as={Link} 
//               to="/stickers" 
//               className="nav-link-simple"
//             >
//               Stickers
//             </Nav.Link>
            
//             <Nav.Link 
//               as={Link} 
//               to="/polaroids" 
//               className="nav-link-simple"
//             >
//               Polaroids
//             </Nav.Link>
            
//             <Nav.Link 
//               as={Link} 
//               to="/contact" 
//               className="nav-link-simple"
//             >
//               Contact
//             </Nav.Link>
//           </Nav>

//           {/* RIGHT SIDE: SEARCH + CART + AUTH */}
//           <div className="d-flex align-items-center flex-wrap ms-lg-3">
//             {/* Search Form */}
//             <Form 
//               className="d-flex align-items-center me-2"
//               onSubmit={handleSearch}
//             >
//               <FormControl
//                 type="search"
//                 placeholder="Search..."
//                 className="search-simple me-2"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
              
//               <Button
//                 type="submit"
//                 className="btn-search-simple"
//               >
//                 Search
//               </Button>
//             </Form>

//             {/* Cart Button */}
//             <Button
//               as={Link}
//               to="/cart"
//               className="btn-cart-simple me-2"
//             >
//               Cart
//             </Button>

//             {/* Auth Buttons */}
//             {currentUser ? (
//               <Button
//                 onClick={handleLogout}
//                 className="btn-logout-simple"
//               >
//                 Logout
//               </Button>
//             ) : (
//               <ButtonGroup>
//                 <Button
//                   as={Link}
//                   to="/login"
//                   className="btn-auth-simple"
//                 >
//                   Login
//                 </Button>
                
//                 <Button
//                   as={Link}
//                   to="/signup"
//                   className="btn-signup-simple"
//                 >
//                   Signup
//                 </Button>
//               </ButtonGroup>
//             )}
//           </div>
//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//   );
// }

// const mapStateToProps = (state) => ({
//   currentUser: state.currentUser
// });

// export default connect(mapStateToProps, { logout })(Nave);