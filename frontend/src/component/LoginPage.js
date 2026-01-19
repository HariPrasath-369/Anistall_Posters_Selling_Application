import { useState } from "react";
import "./loginPage.css";
import { useGoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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
      alert("Guest login failed");
    }
  } catch (error) {
    console.error(error);
    alert("Server not reachable");
  }
};


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("All fields are required");
      return;
    }

    if (!emailRegex.test(email)) {
      alert("Invalid email format");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email, password }),
});

const result = await response.json();

if (result.success) {
  sessionStorage.setItem("isAuthenticated", "true");
  sessionStorage.setItem("useremail", result.email);
  navigate("/home", { replace: true });
  return;
}

alert(result.message);


      if (result === "USER_NOT_FOUND") {
        alert("User not found. Please sign up.");
        navigate("/signup");
        return;
      }

      if (result === "INVALID_PASSWORD") {
        alert("Incorrect password");
        return;
      }

      alert(result);

    } catch (error) {
      console.error("Login error:", error);
      alert("Server not reachable");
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
  body: JSON.stringify({ email: userInfo.email }),
});

const result = await response.json();

if (result.success) {
  sessionStorage.setItem("isAuthenticated", "true");
  sessionStorage.setItem("useremail", result.email);
  navigate("/home", { replace: true });
} else {
  alert(result.message);
}


      } catch (error) {
        console.error(error);
        alert("Google login failed");
      }
    },
    onError: () => alert("Google authentication failed"),
  });

  return (
    <div className="login-page-container">
      <div className="login-card">

        <h1>Welcome Back</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>

          <button type="button" onClick={() => navigate("/signup")}>
            No account? Sign up
          </button>

          <button type="button" onClick={() => googleLogin()}>
            Sign in with Google
          </button>
          <button type="button" onClick={handleGuestLogin}>
  Continue as Guest
</button>


        </form>

      </div>
    </div>
  );
}

export default LoginPage;
