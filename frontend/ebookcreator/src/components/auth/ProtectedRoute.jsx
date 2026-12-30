// The ProtectedRoute.jsx file is used to restrict access to certain pages of your application so that only authenticated (logged-in) users can access them.

// In your E-book Creator project, you don't want an unauthenticated user to directly access the dashboard, create books, edit books or view their profile.


// Import React for creating the component
import React from 'react';

// useLocation: Provides information about the current URL
// Navigate: Redirects the user to another route
import { useLocation, Navigate } from 'react-router-dom';

// Import the reusable loading spinner component
import Spinner from '../UI/Spinner';

// Import the custom authentication hook to access AuthContext
import { useAuth } from '../../context/AuthContext';

// ProtectedRoute restricts access to pages that require authentication
const ProtectedRoute = ({ children }) => {

  // Anything nested inside <ProtectedRoute> will be received
  // as a special React prop called children.
  // Example: <ProtectedRoute><Dashboard /></ProtectedRoute>
  // Here, <Dashboard /> becomes the children prop.

  // Destructure authentication and loading states from AuthContext
  // isAuthenticated: Indicates whether the user is logged in
  // loading: Indicates whether authentication verification is in progress
  const { isAuthenticated, loading } = useAuth();

  // Get information about the current route requested by the user.
  // This helps us remember which page the user originally wanted to visit.
  const location = useLocation();

  // If authentication verification is still in progress,
  // display the loading spinner until the verification is completed.
  // This prevents unnecessary redirects during page refresh.
  if (loading) {
    return <Spinner />;
  }

  // If the user is not authenticated,
  // redirect them to the login page.
  if (!isAuthenticated) {

    // to="/login": Specifies the destination route.

    // state={{ from: location }}: Stores the originally requested
    // route so the login page can redirect the user back
    // after successful authentication.

    // replace: Replaces the current browser history entry
    // with the login page, preventing unnecessary back navigation.

    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If authentication verification is complete and the user is logged in,
  // render the protected component passed through the children prop.
  return children;
};

// Export ProtectedRoute so it can be reused in App.jsx
// to protect routes such as Dashboard, Profile and Book Editor.
export default ProtectedRoute;