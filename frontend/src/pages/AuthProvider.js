import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";
import axios from "axios";

/**
 * Global axios contract
 * Session-based auth depends on cookies – this is NON-NEGOTIABLE
 */
axios.defaults.withCredentials = true;

const AuthContext = createContext(null);

/**
 * Consumer hook
 */
export const useAuth = () => {
  return useContext(AuthContext);
};

/**
 * Provider
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  /**
   * Initialize user from sessionStorage if available
   * Then verify with backend
   */
  const initializeUser = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    sessionStorage.setItem("user", JSON.stringify(userData));
  };

  /**
   * Bootstrap auth state on app load
   * Source of truth → BACKEND (/me)
   */
  useEffect(() => {
    const bootstrapAuth = async () => {
      try {
        // First, check if we have cached user data
        const cachedUser = sessionStorage.getItem("user");
        
        const response = await axios.get(
          "http://localhost:8080/api/auth/me"
        );

        if (response.data.success) {
          // Use backend data as source of truth
          initializeUser(response.data.user);
        } else if (cachedUser) {
          // If backend fails but we have cached data, clear it
          sessionStorage.clear();
          setUser(null);
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error("Auth bootstrap error:", error);
        // Hard reset – no partial states
        setUser(null);
        setIsAuthenticated(false);
        sessionStorage.clear();
      } finally {
        setLoading(false);
      }
    };

    bootstrapAuth();
  }, []);

  /**
   * LOGIN - Updated to store session data
   */
  const login = async (email, password) => {
    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/login",
        { email, password }
      );

      if (!response.data.success) {
        return {
          success: false,
          message: response.data.message
        };
      }

      /**
       * After login, immediately hydrate user from backend
       * This endpoint should return full user data from session
       */
      const meResponse = await axios.get(
        "http://localhost:8080/api/auth/me"
      );

      if (meResponse.data.success) {
        // Store user data in sessionStorage
        initializeUser(meResponse.data.user);
        
        return { 
          success: true,
          user: meResponse.data.user 
        };
      }

      return { success: false, message: "Auth hydration failed" };
    } catch (error) {
      console.error("Login error:", error);
      return {
        success: false,
        message: error.response?.data?.message || "Login failed"
      };
    }
  };

  /**
   * GOOGLE LOGIN (SESSION-BASED)
   */
  const googleLogin = async (userInfo) => {
    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/google",
        {
          email: userInfo.email,
          name: userInfo.name
        }
      );

      if (!response.data.success) {
        return { success: false };
      }

      // Get user data from session
      const meResponse = await axios.get(
        "http://localhost:8080/api/auth/me"
      );

      if (meResponse.data.success) {
        initializeUser(meResponse.data.user);
        return { 
          success: true,
          user: meResponse.data.user 
        };
      }

      return { success: false };
    } catch (error) {
      console.error("Google login error:", error);
      return { success: false };
    }
  };

  /**
   * LOGOUT – FULL TEARDOWN
   */
  const logout = async () => {
    try {
      await axios.post("http://localhost:8080/api/auth/logout");
    } catch (_) {
      console.error("Logout error:", _);
      // backend failure should NOT block logout UX
    } finally {
      sessionStorage.clear();
      setUser(null);
      setIsAuthenticated(false);
    }
  };

  /**
   * UPDATE USER (PROFILE EDITS)
   */
  const updateUser = (updatedFields) => {
    setUser((prev) => {
      const updatedUser = { ...prev, ...updatedFields };
      sessionStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );
      return updatedUser;
    });
  };

  /**
   * Get user from sessionStorage (for quick access)
   */
  const getCachedUser = () => {
    const cached = sessionStorage.getItem("user");
    return cached ? JSON.parse(cached) : null;
  };

  /**
   * Check if user is authenticated (client-side check)
   */
  const checkAuth = () => {
    const cached = sessionStorage.getItem("user");
    return cached !== null;
  };

  /**
   * Context contract
   */
  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    googleLogin,
    logout,
    updateUser,
    getCachedUser, // Export for direct session access
    checkAuth // Export for quick auth check
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;