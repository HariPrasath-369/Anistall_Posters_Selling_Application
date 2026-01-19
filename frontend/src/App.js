import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";

// import Nave from "./component/Nave";
// import Home from "./component/Home";
// import Cart from "./component/Cart";
// import Contact from "./component/Contact";
// import Posters from "./component/Posters";
// import MultiplePoster from "./component/MultiplePoster";
// import CustomPoster from "./component/CustomPoster";
// import Stickers from "./component/Stickers";
// import Polaroids from "./component/Polaroids";
// import SearchResults from "./component/SearchResults";
import Login from "./component/LoginPage";
import Signup from "./component/SignUpPage";

import Navbar from './component/Navebar';
// import LoginModal from './components/LoginModal';
import Home from './pages/Home';
import Posters from './pages/Posters';
import Polaroids from './pages/Polaroids';
import Cart from './pages/Cart';
import Account from './pages/Account';
import Contact from './pages/Contact';
import About from './pages/About';
// import Signup from './pages/Signup';

import ProtectedRoute from "./routes/ProtectedRoutes";
import { isAuthenticated } from "./utils/auth";

function App() {
  return (
    <GoogleOAuthProvider clientId="234441523628-p4v42bjqhi2mujehlo9kdsb55f11c5kf.apps.googleusercontent.com">

      {isAuthenticated() && <Navbar />}

      <Routes>

        <Route
          path="/"
          element={
            isAuthenticated()
              ? <Navigate to="/home" replace />
              : <Navigate to="/login" replace />
          }
        />

      
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* PROTECTED ROUTES (NESTED CORRECTLY) */}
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