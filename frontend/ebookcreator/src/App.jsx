import React from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import DashboardPage from "./components/pages/DashBoardPage";
import EditorPage from "./components/pages/EditorPage";
import ProfilePage from "./components/pages/ProfilePage";
import { landingpages as LandingPage } from "./components/pages/landingpages";
import LoginPage from "./components/pages/loginPage";
import SignupPage from "./components/pages/signupPage";
import ViewBookPage from "./components/pages/viewbookpage";

const App = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/editor/:bookId"
        element={
          <ProtectedRoute>
            <EditorPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/view-book/:bookId"
        element={
          <ProtectedRoute>
            <ViewBookPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default App;