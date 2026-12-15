import React from "react";
import { Routes, Route } from "react-router-dom";

// Páginas públicas
import Home from "../src/pages/Home";
import SignIn from "../src/pages/Login";
import SignUp from "../src/pages/SignUp";
import AboutUs from "../src/pages/AboutUs";
import Privacy from "../src/pages/PrivacyP";

// Páginas protegidas
import MyAccount from "../src/pages/ClientAccount";
import Dashboard from "../src/pages/ClientDashboard";

// Mock de ProtectedRoute para test 
function ProtectedRoute({ children }) {
  return <>{children}</>;
}

export default function TestRoutes() {
  return (
    <Routes>
      {/* Públicas */}
      <Route path="/" element={<Home />} />
      <Route path="/sign-in" element={<SignIn />} />
      <Route path="/sign-up" element={<SignUp />} />
      <Route path="/aboutus" element={<AboutUs />} />
      <Route path="/privacy" element={<Privacy />} />

      {/* Protegidas */}
      <Route
        path="/myAccount"
        element={
          <ProtectedRoute>
            <MyAccount />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
