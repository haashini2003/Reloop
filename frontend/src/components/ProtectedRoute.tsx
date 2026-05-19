import { Navigate } from "react-router-dom";
import React from "react";

type Props = {
  children: React.ReactNode;
  role?: "user" | "admin";
};

export default function ProtectedRoute({ children, role }: Props) {
  const token = localStorage.getItem("token");

  // ✅ SAFE PARSE (NEVER CRASH)
  let storedUser: any = null;

  try {
    storedUser = JSON.parse(localStorage.getItem("user") || "null");
  } catch (err) {
    storedUser = null;
  }

  // ✅ SUPPORT BOTH BACKEND STRUCTURES
  const userRole =
    storedUser?.role ||
    storedUser?.user?.role ||
    localStorage.getItem("role");

  // ❌ NOT LOGGED IN
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // ❌ ROLE MISMATCH
  if (role && userRole !== role) {
    // admin-க்கு fallback allow (optional safe design)
    if (userRole === "admin") {
      return <>{children}</>;
    }

    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}