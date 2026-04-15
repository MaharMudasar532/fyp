import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./Home";
import Security from "./Security";
import Politics from "./Politics";
import TheBigStory from "./TheBigStory";
import Business from "./Business";
import AdminLogin from "./AdminLogin";
import AdminDashboard from "./AdminDashboard";
import AdminRoute from "./AdminRoute";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Default route shows the Home page */}
        <Route path="/" element={<Home />} />

        {/* Security page route */}
        <Route path="/security" element={<Security />} />
        {/* Politics page route */}
        <Route path="/politics" element={<Politics />} />
        {/* The Big Story page route */}
        <Route path="/the-big-story" element={<TheBigStory />} />
        {/* Business page route */}
        <Route path="/business" element={<Business />} />

        {/* /admin route logic: handled by AdminRoute component */}
        <Route path="/admin" element={<AdminRoute />} />

        {/* Protected Dashboard route */}
        <Route
          path="/admin/dashboard"
          element={
            localStorage.getItem('adminLoggedIn') === 'true'
              ? <AdminDashboard />
              : <Navigate to="/admin" replace />
          }
        />
      </Routes>
    </Router>
  );
};

export default App;