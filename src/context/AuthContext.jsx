import React, { createContext, useContext, useReducer, useEffect } from "react";
import { authAPI } from "../services/api";

const AuthContext = createContext();

// Auth reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN_START":
      return {
        ...state,
        loading: true,
        error: null,
      };
    case "LOGIN_SUCCESS":
      return {
        ...state,
        loading: false,
        isAuthenticated: true,
        user: action.payload.user,
        userType: action.payload.userType,
        error: null,
      };
    case "LOGIN_FAILURE":
      return {
        ...state,
        loading: false,
        isAuthenticated: false,
        user: null,
        userType: null,
        error: action.payload,
      };
    case "LOGOUT":
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        userType: null,
        error: null,
      };
    case "UPDATE_USER":
      return {
        ...state,
        user: { ...state.user, ...action.payload },
      };
    case "CLEAR_ERROR":
      return {
        ...state,
        error: null,
      };
    default:
      return state;
  }
};

// Initial state
const initialState = {
  isAuthenticated: false,
  user: null,
  userType: null, // 'user' or 'vendor'
  loading: false,
  error: null,
};

// Auth provider component
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Check for existing auth on mount
  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("accessToken");
      const user = localStorage.getItem("user");
      const userType = localStorage.getItem("userType");

      if (token && user) {
        try {
          const userData = JSON.parse(user);
          dispatch({
            type: "LOGIN_SUCCESS",
            payload: {
              user: userData,
              userType: userType || "user",
            },
          });
        } catch (error) {
          // Invalid stored data, clear it
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          localStorage.removeItem("user");
          localStorage.removeItem("userType");
        }
      }
    };

    checkAuth();
  }, []);

  // Login functions
  const loginUser = async (credentials) => {
    dispatch({ type: "LOGIN_START" });
    try {
      const response = await authAPI.loginUser(credentials);
      const { user, accessToken, refreshToken } = response.data;

      // Store auth data
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("userType", "user");

      dispatch({
        type: "LOGIN_SUCCESS",
        payload: {
          user,
          userType: "user",
        },
      });

      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Login failed";
      dispatch({
        type: "LOGIN_FAILURE",
        payload: errorMessage,
      });
      return { success: false, error: errorMessage };
    }
  };

  const loginVendor = async (credentials) => {
    dispatch({ type: "LOGIN_START" });
    try {
      const response = await authAPI.loginVendor(credentials);
      const { vendor, accessToken, refreshToken } = response.data;

      // Store auth data
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("user", JSON.stringify(vendor));
      localStorage.setItem("userType", "vendor");

      dispatch({
        type: "LOGIN_SUCCESS",
        payload: {
          user: vendor,
          userType: "vendor",
        },
      });

      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Login failed";
      dispatch({
        type: "LOGIN_FAILURE",
        payload: errorMessage,
      });
      return { success: false, error: errorMessage };
    }
  };

  // Registration functions
  const registerUser = async (userData) => {
    dispatch({ type: "LOGIN_START" });
    try {
      const response = await authAPI.registerUser(userData);
      const { user, accessToken, refreshToken } = response.data;

      // Store auth data
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("userType", "user");

      dispatch({
        type: "LOGIN_SUCCESS",
        payload: {
          user,
          userType: "user",
        },
      });

      return { success: true };
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Registration failed";
      dispatch({
        type: "LOGIN_FAILURE",
        payload: errorMessage,
      });
      return { success: false, error: errorMessage };
    }
  };

  const registerVendor = async (vendorData) => {
    dispatch({ type: "LOGIN_START" });
    try {
      const response = await authAPI.registerVendor(vendorData);
      const { vendor, accessToken, refreshToken } = response.data;

      // Store auth data
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("user", JSON.stringify(vendor));
      localStorage.setItem("userType", "vendor");

      dispatch({
        type: "LOGIN_SUCCESS",
        payload: {
          user: vendor,
          userType: "vendor",
        },
      });

      return { success: true };
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Registration failed";
      dispatch({
        type: "LOGIN_FAILURE",
        payload: errorMessage,
      });
      return { success: false, error: errorMessage };
    }
  };

  // Guest login
  const loginAsGuest = async () => {
    dispatch({ type: "LOGIN_START" });
    try {
      const response = await authAPI.registerUser({
        name: "Guest User",
        email: `guest_${Date.now()}@example.com`,
        password: "guest123",
        isGuest: true,
      });
      const { user, accessToken, refreshToken } = response.data;

      // Store auth data
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("userType", "user");

      dispatch({
        type: "LOGIN_SUCCESS",
        payload: {
          user,
          userType: "user",
        },
      });

      return { success: true };
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Guest login failed";
      dispatch({
        type: "LOGIN_FAILURE",
        payload: errorMessage,
      });
      return { success: false, error: errorMessage };
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    localStorage.removeItem("userType");
    dispatch({ type: "LOGOUT" });
  };

  // Update user data
  const updateUser = (userData) => {
    const updatedUser = { ...state.user, ...userData };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    dispatch({
      type: "UPDATE_USER",
      payload: userData,
    });
  };

  // Clear error
  const clearError = () => {
    dispatch({ type: "CLEAR_ERROR" });
  };

  const value = {
    ...state,
    loginUser,
    loginVendor,
    registerUser,
    registerVendor,
    loginAsGuest,
    logout,
    updateUser,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default AuthContext;
