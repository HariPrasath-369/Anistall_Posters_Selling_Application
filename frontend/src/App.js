import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";

import Login from "./component/LoginPage";
import Signup from "./component/SignUpPage";

import Navbar from "./component/Navebar";

import Home from "./pages/Home";
import Posters from "./pages/Posters";
import Polaroids from "./pages/Polaroids";
import Cart from "./pages/Cart";
import Account from "./pages/AuthProvider";
import Contact from "./pages/Contact";
import About from "./pages/About";

import ProtectedRoute from "./routes/ProtectedRoutes";
import { isAuthenticated } from "./utils/auth";

function App() {
  const location = useLocation();

  // Hide Navbar only on login & signup
  const hideNavbarOn = ["/login", "/signup"];
  const showNavbar = !hideNavbarOn.includes(location.pathname);

  return (
    <GoogleOAuthProvider clientId="234441523628-p4v42bjqhi2mujehlo9kdsb55f11c5kf.apps.googleusercontent.com">

      {/* NAVBAR CONTROL PLANE */}
      {showNavbar && isAuthenticated() && <Navbar />}

      <Routes>

        {/* ROOT REDIRECTION */}
        <Route
          path="/"
          element={
            isAuthenticated()
              ? <Navigate to="/home" replace />
              : <Navigate to="/login" replace />
          }
        />

        {/* PUBLIC ROUTES */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* PROTECTED ROUTES */}
        <Route element={<ProtectedRoute />}>

          <Route path="/home" element={<Home />} />
          <Route path="/posters" element={<Posters />} />
          <Route path="/polaroids" element={<Polaroids />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/account" element={<Account />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />

        </Route>

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>

    </GoogleOAuthProvider>
  );
}

export default App;
