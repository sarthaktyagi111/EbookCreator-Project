// This file is your Axios Instance Configuration file in the frontend utils folder.

// Its main purpose is to create a common Axios instance that handles all HTTP requests between your frontend and backend.

// It also automatically attaches the user's authentication token to requests and handles common API errors globally.
// Import axios library to make HTTP requests to the backend
import axios from "axios";

// Import the base URL of our backend server
import { BASE_URL } from "./apipath";

// Create a common Axios instance with default configurations
// All API requests can use this instance instead of configuring axios repeatedly
const axiosInstance = axios.create({
  baseURL: BASE_URL, // Base URL of the backend server
  timeout: 80000,    // Maximum time to wait for a response (80 seconds)

  // Default headers sent with every request
  headers: {
    "Content-Type": "application/json", // Send request data in JSON format
    Accept: "application/json",         // Expect JSON response from the server
  },
});

// REQUEST INTERCEPTOR
// Executes automatically before every API request is sent to the backend
axiosInstance.interceptors.request.use(
  (config) => {

    // Get the user's authentication token from browser localStorage
    const accessToken = localStorage.getItem("token");

    // If a token exists, attach it to the Authorization header
    // Backend uses this token to verify the user's identity
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    // Return the updated request configuration so the request can continue
    return config;
  },
  (error) => {
    // Handle errors that occur while preparing the request
    return Promise.reject(error);
  }
);

// RESPONSE INTERCEPTOR
// Executes automatically whenever a response is received from the backend
axiosInstance.interceptors.response.use(
  (response) => {

    // If the request is successful, return the response to the calling component
    return response;
  },
  (error) => {

    // Handle common API errors in one place instead of handling them repeatedly
    if (error.response) {

      // Handle internal server errors (HTTP status 500)
      if (error.response.status === 500) {
        console.error("Server error. Please try again later.");
      }

    } else if (error.code === "ECONNABORTED") {

      // Handle requests that take longer than the configured timeout
      console.error("Request timeout. Please try again.");
    }

    // Pass the error back to the component so it can handle it if required
    return Promise.reject(error);
  }
);

// Export the configured Axios instance
// Other frontend files can import and use it to make API requests
export default axiosInstance;