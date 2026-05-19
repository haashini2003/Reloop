import { useState } from "react";
import "./premiumAuth.css";

export default function PremiumLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="auth-wrapper">

      {/* floating background orbs */}
      <div className="orb orb1"></div>
      <div className="orb orb2"></div>
      <div className="orb orb3"></div>

      <div className="auth-card">

        <h1 className="logo">RELOOP</h1>
        <p className="tagline">Build. Reconnect. Restart.</p>

        <input
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button>Sign in</button>

        <div className="footer">
          New here? <a href="/register">Create account</a>
        </div>

      </div>
    </div>
  );
}