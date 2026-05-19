import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";

import ProtectedRoute from "./components/ProtectedRoute";
import PageWrapper from "./components/PageWrapper";

import { useState } from "react";

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <Routes>

      <Route path="/" element={<Login />} />

      {/* USER */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute role="user">
            <PageWrapper role="user" dark={dark} setDark={setDark}>
              <UserDashboard />
            </PageWrapper>
          </ProtectedRoute>
        }
      />

      {/* ADMIN */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute role="admin">
            <PageWrapper role="admin" dark={dark} setDark={setDark}>
              <AdminDashboard />
            </PageWrapper>
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}