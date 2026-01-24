// frontend/src/pages/LoginPage.js
import { useState } from "react";
import "./loginPage.css";
import { useGoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleGuestLogin = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/auth/guest", {
        method: "POST",
        credentials: "include",
      });

      const result = await response.text();

      if (result === "GUEST_LOGIN_SUCCESS") {
        sessionStorage.setItem("isAuthenticated", "true");
        sessionStorage.setItem("role", "GUEST");
        navigate("/home", { replace: true });
      } else {
        setError("Guest login failed");
      }
    } catch (error) {
      console.error(error);
      setError("Server not reachable");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("All fields are required");
      return;
    }

    if (!emailRegex.test(email)) {
      setError("Invalid email format");
      return;
    }

    setLoading(true);

    try {
      const result = await login(email, password);
      
      if (result.success) {
        navigate("/home", { replace: true });
      } else {
        if (result.redirectToSignup) {
          navigate("/signup");
        } else {
          setError(result.message || "Login failed");
        }
      }
    } catch (error) {
      setError("An error occurred during login");
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const userInfo = await fetch(
          "https://www.googleapis.com/oauth2/v3/userinfo",
          {
            headers: {
              Authorization: `Bearer ${tokenResponse.access_token}`,
            },
          }
        ).then(res => res.json());

        const response = await fetch("http://localhost:8080/api/auth/google", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            email: userInfo.email,
            name: userInfo.name 
          }),
          credentials: "include"
        });

        const result = await response.json();

        if (result.success) {
          sessionStorage.setItem("isAuthenticated", "true");
          sessionStorage.setItem("userEmail", userInfo.email);
          if (result.userId) {
            sessionStorage.setItem("userId", result.userId);
          }
          navigate("/home", { replace: true });
        } else {
          setError(result.message || "Google login failed");
        }
      } catch (error) {
        console.error(error);
        setError("Google login failed");
      }
    },
    onError: () => setError("Google authentication failed"),
  });

  return (
    <div className="login-page-container">
      <div className="login-card">
        <h1>Welcome Back</h1>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

          <button type="button" onClick={() => navigate("/signup")} disabled={loading}>
            No account? Sign up
          </button>

          <button type="button" onClick={() => googleLogin()} disabled={loading}>
            Sign in with Google
          </button>
          
          <button type="button" onClick={handleGuestLogin} disabled={loading}>
            Continue as Guest
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;