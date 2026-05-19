import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const getDeviceId = () => {
    let id = localStorage.getItem("deviceId");

    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("deviceId", id);
    }

    return id;
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // ❗ NO refresh

    setLoading(true);
    setMsg("");
    setError("");

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          deviceId: getDeviceId(),
        }),
      });

      const data = await res.json();

      setLoading(false);

      // ❌ ERROR HANDLING
      if (!res.ok) {
        setError(data?.message || "Login failed ❌");
        return;
      }

      // ✅ SUCCESS MESSAGE
      setMsg("Login Successful 🎉");

      // 🔐 ROLE SAFE
      const role = data?.user?.role || "user";

      // 💾 STORE TOKEN
      if (data?.token) {
        localStorage.setItem("token", data.token);
      }

      // 💾 STORE USER (FIXED STRUCTURE)
      localStorage.setItem(
        "user",
        JSON.stringify({
          role: role,
          email: data?.user?.email || email,
        })
      );

      // 💾 STORE ROLE SEPARATELY (IMPORTANT FIX)
      localStorage.setItem("role", role);

      // 🚀 REDIRECT
      if (role === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }

    } catch (err) {
      setLoading(false);
      setError("Server error ❌");
    }
  };

  return (
    <div className="container">
      <form className="card" onSubmit={handleLogin}>
        <h1 className="title">RELOOP 🔄</h1>
        <p className="sub">Reimagine • Reconnect • Restart</p>

        <input
          className="input"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="btn" disabled={loading}>
          {loading ? "Logging..." : "Login"}
        </button>

        {error && <p className="error">{error}</p>}
        {msg && <p className="msg">{msg}</p>}

        <p className="link">
          New user? <Link to="/register">Register</Link>
        </p>
      </form>

      <style>{css}</style>
    </div>
  );
}

/* ================= CSS (UNCHANGED) ================= */

const css = `
.container{
  height:100vh;
  display:flex;
  justify-content:center;
  align-items:center;
  background: radial-gradient(circle,#0f172a,#020617);
}

.card{
  width:360px;
  padding:30px;
  border-radius:20px;
  background:rgba(255,255,255,0.06);
  backdrop-filter:blur(20px);
  border:1px solid rgba(0,255,136,0.3);
  text-align:center;
}

.title{color:#00ff88}
.sub{color:#00c2ff;font-size:12px;margin-bottom:20px}

.input{
  width:100%;
  padding:12px;
  margin:8px 0;
  border-radius:10px;
  border:none;
  background:rgba(0,0,0,0.6);
  color:#00ff88;
}

.btn{
  width:100%;
  padding:12px;
  border:none;
  border-radius:10px;
  background:linear-gradient(90deg,#00ff88,#00c2ff);
  font-weight:bold;
  cursor:pointer;
}

.btn:disabled{
  opacity:0.6;
}

.error{color:red;margin-top:10px}
.msg{color:#00ff88;margin-top:10px}
.link{color:#ccc;margin-top:10px}
`;