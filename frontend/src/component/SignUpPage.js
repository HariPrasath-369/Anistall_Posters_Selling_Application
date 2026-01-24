// frontend/src/pages/SignUpPage.js
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useGoogleLogin } from "@react-oauth/google";
import "./SignUpPage.css";
import { useAuth } from "../context/AuthContext";

const SignUpPage = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pass, setPass] = useState("");
  const [cpass, setCpass] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name.trim()) {
      setError("Name is required");
      return;
    }

    if (!emailRegex.test(email)) {
      setError("Invalid email format");
      return;
    }

    if (pass !== cpass) {
      setError("Passwords do not match");
      return;
    }

    if (pass.length < 8 || !/[a-z]/.test(pass) || !/[0-9]/.test(pass)) {
      setError("Password must be 8+ chars with lowercase & number");
      return;
    }

    setLoading(true);

    try {
      const userData = {
        name: name,
        email: email,
        password: pass,
        phoneNumber: phone,
        confirmPassword: cpass
      };

      const result = await signup(userData);

      if (result.success) {
        setSuccess("Account created successfully 🎉");
        setTimeout(() => navigate("/home"), 1500);
      } else {
        setError(result.message || "Signup failed");
      }
    } catch (err) {
      setError("Sign up failed. Please try again.");
      console.error("Signup error:", err);
    } finally {
      setLoading(false);
    }
  };

  const googleSignup = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        setLoading(true);
        setError("");
        setSuccess("");

        const userInfo = await fetch(
          "https://www.googleapis.com/oauth2/v3/userinfo",
          {
            headers: {
              Authorization: `Bearer ${tokenResponse.access_token}`,
            },
          }
        ).then((res) => res.json());

        const response = await fetch(
          "http://localhost:8080/api/auth/signup/google",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: userInfo.name,
              email: userInfo.email,
            }),
            credentials: "include"
          }
        );

        const result = await response.json();

        if (result.success) {
          sessionStorage.setItem("isAuthenticated", "true");
          sessionStorage.setItem("userEmail", userInfo.email);
          if (result.userId) {
            sessionStorage.setItem("userId", result.userId);
          }
          setSuccess("Signed up with Google successfully");
          setTimeout(() => navigate("/home"), 1500);
        } else {
          setError(result.message || "Google signup failed");
        }
      } catch (err) {
        console.error(err);
        setError("Google signup failed");
      } finally {
        setLoading(false);
      }
    },
    onError: () => setError("Google authentication failed"),
  });

  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  return (
    <div className="signup-page-container">
      <div className="signup-card">
        <h2 className="signup-title">Create Account</h2>

        {success && <div className="success-message">{success}</div>}
        {error && <div className="error-message">{error}</div>}

        <form className="signup-form" onSubmit={handleSubmit}>
          <label className="form-label">Username</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearMessages();
            }}
            className="form-input"
            disabled={loading}
            required
          />

          <label className="form-label">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearMessages();
            }}
            className="form-input"
            disabled={loading}
            required
          />

          <label className="form-label">Phone Number</label>
          <input
            type="text"
            placeholder="Enter your phone number"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearMessages();
            }}
            className="form-input"
            disabled={loading}
            required
          />

          <label className="form-label">Password</label>
          <input
            type="password"
            placeholder="Create a password"
            value={pass}
            onChange={(e) => {
              setPass(e.target.value);
              clearMessages();
            }}
            className="form-input"
            disabled={loading}
            required
          />

          <label className="form-label">Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm your password"
            value={cpass}
            onChange={(e) => {
              setCpass(e.target.value);
              clearMessages();
            }}
            className="form-input"
            disabled={loading}
            required
          />

          <button className="submit-button" type="submit" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="login-link">
          Sign up with Google?{" "}
          <button
            type="button"
            className="link-button"
            onClick={() => googleSignup()}
            disabled={loading}
          >
            Google
          </button>
        </div>

        <div className="login-link">
          Already have an account?{" "}
          <button
            className="link-button"
            onClick={() => navigate("/login")}
            disabled={loading}
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;