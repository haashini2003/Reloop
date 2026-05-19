import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

type Props = {
  children: React.ReactNode;
  role: "user" | "admin";
  dark: boolean;
  setDark: (val: boolean) => void;
};

export default function PageWrapper({
  children,
  role,
  dark,
  setDark,
}: Props) {

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login";
  };

  return (
    <div className={`app ${dark ? "dark" : "light"}`}>

      {/* NAVBAR */}
      <Navbar dark={dark} setDark={setDark} />

      {/* MAIN LAYOUT */}
      <div className="layout">

        {/* SIDEBAR */}
        <Sidebar role={role} onLogout={handleLogout} />

        {/* CONTENT */}
        <div className="content">
          {children}
        </div>

      </div>

      <style>{css}</style>

    </div>
  );
}

/* ================= CSS ================= */
const css = `
.app {
  height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: Arial;
  transition: 0.3s ease;
}

.dark {
  background: #0f172a;
  color: white;
}

.light {
  background: #f4f6fb;
  color: black;
}

.layout {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.content {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}
`;