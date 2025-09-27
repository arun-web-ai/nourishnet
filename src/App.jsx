import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { SignedIn, SignedOut, useUser, SignInButton } from "@clerk/clerk-react";
import AppHeader from "./components/AppHeader";
import DashboardLayout from "./components/DashboardLayout";
import DashboardOverview from "./components/DashboardOverview";
import MenuManager from "./components/MenuManager";
import Orders from "./components/Orders";
import Subscriptions from "./components/Subscriptions";
import DeliveryStaff from "./components/DeliveryStaff";
import BusinessMetrics from "./components/BusinessMetrics";
import LandingPage from "./components/LandingPage";
import "./App.css";

// Note: ClerkProvider is now in main.jsx

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  return (
    <SignedIn>
      {children}
    </SignedIn>
  );
};

// Public Route Component (only for signed out users)
const PublicRoute = ({ children }) => {
  return (
    <SignedOut>
      {children}
    </SignedOut>
  );
};

// Main App Routes
const AppRoutes = () => {
  const { user, isLoaded } = useUser();

  if (!isLoaded) {
    return (
      <div className="app-loading">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <Routes>
      <Route 
        path="/" 
        element={
          <SignedOut>
            <LandingPage />
          </SignedOut>
        } 
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardOverview />} />
        <Route path="menus" element={<MenuManager />} />
        <Route path="orders" element={<Orders />} />
        <Route path="subscriptions" element={<Subscriptions />} />
        <Route path="staff" element={<DeliveryStaff />} />
        <Route path="analytics" element={<BusinessMetrics />} />
      </Route>
      <Route path="*" element={
        <SignedIn>
          <Navigate to="/dashboard" replace />
        </SignedIn>
      } />
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <div className="App">
        <AppHeader />
        <AppRoutes />
      </div>
    </Router>
  );
}

export default App;