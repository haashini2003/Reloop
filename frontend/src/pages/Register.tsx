import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    role: "user"
  });

  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [msg, setMsg] = useState("");

  // INPUT HANDLER
  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // SEND OTP
  const sendOtp = async (e: any) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email })
      });

      const data = await res.json();
      setMsg(data.message);

      if (data.success) setStep(2);
    } catch {
      setMsg("Server error ❌");
    }
  };

  // VERIFY + REGISTER
  const verifyOtp = async () => {
    try {
      const res = await fetch("http://localhost:5000/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, otp })
      });

      const data = await res.json();

      if (!data.success) {
        setMsg(data.message);
        return;
      }

      await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      setMsg("Registered Successfully 🎉");

      setTimeout(() => navigate("/login"), 1200);
    } catch {
      setMsg("Server error ❌");
    }
  };

  return (
    <div className="container">
      <div className="overlay"></div>

      <div className="card">
        <h1 className="title">RELOOP 🔄</h1>
        <p className="sub">Join & Reimagine the Market</p>

        {/* STEP 1 */}
        {step === 1 && (
          <form onSubmit={sendOtp}>
            <input name="firstName" placeholder="First Name" onChange={handleChange} />
            <input name="lastName" placeholder="Last Name" onChange={handleChange} />
            <input name="email" placeholder="Email" onChange={handleChange} />
            <input name="phone" placeholder="Phone" onChange={handleChange} />
            <input name="password" type="password" placeholder="Password" onChange={handleChange} />

            <select name="role" onChange={handleChange}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>

            <button type="submit">Send OTP</button>
          </form>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <input
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <button onClick={verifyOtp}>Verify & Register</button>
          </>
        )}

        <p className="msg">{msg}</p>
      </div>

      {/* ================= CSS ================= */}
      <style>{`
        .container {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: url("https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5") center/cover;
          position: relative;
          font-family: "Segoe UI", sans-serif;
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.7);
        }

        .card {
          position: relative;
          z-index: 2;
          width: 380px;
          padding: 30px;
          border-radius: 20px;
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(18px);
          border: 1px solid rgba(0,255,136,0.3);
          text-align: center;
          color: white;
        }

        .title {
          color: #00ff88;
          margin-bottom: 5px;
        }

        .sub {
          color: #00c2ff;
          margin-bottom: 20px;
          font-size: 14px;
        }

        input, select {
          width: 100%;
          padding: 12px;
          margin: 8px 0;
          border-radius: 10px;
          border: none;
          outline: none;
          background: rgba(0,0,0,0.6);
          color: #00ff88;
        }

        button {
          width: 100%;
          padding: 12px;
          border-radius: 10px;
          border: none;
          background: linear-gradient(90deg, #00ff88, #00c2ff);
          font-weight: bold;
          cursor: pointer;
          margin-top: 10px;
        }

        button:hover {
          transform: scale(1.03);
        }

        .msg {
          margin-top: 10px;
          color: #00ff88;
        }
      `}</style>
    </div>
  );
}