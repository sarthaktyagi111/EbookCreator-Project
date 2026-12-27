// This AuthContext.jsx file manages the authentication state of your entire React application.

// It helps all components access common authentication-related data and functions, such as:
// - Currently logged-in user.
// - Whether the user is authenticated.
// - Login and logout functionality.
// - Updating user information.
// - Checking whether the user was already logged in when they reopened the website.

import React, { createContext, useContext, useState, useEffect } from "react";
import axiosInstance from "../utils/axiosinstance";
import { API_PATHS } from "../utils/apipath";

// Create a Context to store authentication-related data
// This context allows different components to access the user's login status
const AuthContext = createContext();

// Custom hook to access the AuthContext values
// Any component can use this hook to access user, login, logout, etc.
export const useAuth = () => {
  const context = useContext(AuthContext);

  // Throw an error if useAuth is used outside the AuthProvider
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};

// AuthProvider provides authentication data and functions
// to all the components wrapped inside it
export const AuthProvider = ({ children }) => {

  // Stores the currently logged-in user's information
  const [user, setUser] = useState(null);

  // Tracks whether the authentication status is still being checked
  const [loading, setLoading] = useState(true);

  // Tracks whether the user is currently logged in or not
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // useEffect runs when the AuthProvider is first mounted
  // It checks whether the user was already logged in previously
  useEffect(() => {
    checkAuthStatus();
  }, []);

  // Checks the user's login status using data stored in localStorage
  const checkAuthStatus = async () => {
    try {
      // Get the authentication token and user information from localStorage
      const token = localStorage.getItem("token");
      const userStr = localStorage.getItem("user");

      // If both token and user information exist,
      // consider the user already logged in
      if (token && userStr) {
        const userData = JSON.parse(userStr);

        setUser(userData);
        setIsAuthenticated(true);
      }
    } catch (error) {
      // Handle errors while checking the authentication status
      console.error("Auth check failed:", error);

      // Clear invalid authentication data and log out the user
      logout();
    } finally {
      // Stop the loading state after checking authentication
      setLoading(false);
    }
  };

  // Called after successful login
  // Stores the token and user information in localStorage
  const login = (userData, token) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));

    // Update the React authentication states
    setUser(userData);
    setIsAuthenticated(true);
    setLoading(false);
  };

  // Logs out the current user
  const logout = () => {
    // Remove all authentication-related data from localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    // Reset authentication states
    setUser(null);
    setIsAuthenticated(false);

    // Redirect the user to the home page
    window.location.href = "/";
  };

  // Updates the currently logged-in user's information
  const updateUser = (updatedUserData) => {

    // Merge existing user information with the updated information
    const newUserData = { ...user, ...updatedUserData };

    // Save the updated information in localStorage
    localStorage.setItem("user", JSON.stringify(newUserData));

    // Update the user state so React components get the latest data
    setUser(newUserData);
  };

  // Collect all authentication-related states and functions
  // that need to be shared with other components
  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    logout,
    updateUser,
  };

  // AuthContext.Provider makes the above values available
  // to all components inside AuthProvider
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};