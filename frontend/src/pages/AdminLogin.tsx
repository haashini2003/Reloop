import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await fetch("http://localhost:5000/admin-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.success) {
        navigate("/admin/dashboard");
      } else {
        alert("Invalid Admin ❌");
      }
    } catch {
      alert("Backend not reachable");
    }
  };

  return (
    <div style={container}>
      <div style={card}>
        <h2>Admin Login</h2>

        <input placeholder="Email" style={input} onChange={(e) => setEmail(e.target.value)} />
        <input placeholder="Password" type="password" style={input} onChange={(e) => setPassword(e.target.value)} />

        <button style={btn} onClick={login}>
          Login
        </button>
      </div>
    </div>
  );
}

const container = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#1e293b",
};

const card = {
  width: "350px",
  padding: "30px",
  background: "rgba(255,255,255,0.1)",
  color: "white",
  borderRadius: "20px",
};

const input = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
};

const btn = {
  width: "100%",
  padding: "10px",
  background: "black",
  color: "white",
};