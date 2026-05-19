import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function OTP() {
  const location = useLocation();
  const navigate = useNavigate();

  // ================= EMAIL =================
  const email =
    location.state?.email || localStorage.getItem("otpEmail") || "";

  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(300);
  const [canResend, setCanResend] = useState(false);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // ================= SAVE EMAIL =================
  useEffect(() => {
    if (location.state?.email) {
      localStorage.setItem("otpEmail", location.state.email);
    }
  }, [location.state]);

  // ================= TIMER =================
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(interval);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // ================= VERIFY OTP =================
  const verifyOtp = async () => {
    if (!otp) {
      setMsg("Enter OTP ❌");
      return;
    }

    if (!email) {
      setMsg("Email missing ❌");
      return;
    }

    try {
      setLoading(true);
      setMsg("");

      const res = await fetch("http://localhost:5000/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          otp,
        }),
      });

      const data = await res.json();

      setMsg(data.message);

      if (data.success) {
        localStorage.removeItem("otpEmail");

        setTimeout(() => {
          navigate("/login");
        }, 1500);
      }
    } catch (err) {
      console.log(err);
      setMsg("Server error ❌");
    } finally {
      setLoading(false);
    }
  };

  // ================= RESEND OTP =================
  const resendOtp = async () => {
    if (!email) {
      setMsg("Email missing ❌");
      return;
    }

    try {
      setLoading(true);
      setMsg("");

      const res = await fetch("http://localhost:5000/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
        }),
      });

      const data = await res.json();

      setMsg(data.message);

      if (data.success) {
        setTimer(300);
        setCanResend(false);

        const interval = setInterval(() => {
          setTimer((prev) => {
            if (prev <= 1) {
              setCanResend(true);
              clearInterval(interval);
              return 0;
            }

            return prev - 1;
          });
        }, 1000);
      }
    } catch (err) {
      console.log(err);
      setMsg("Server error ❌");
    } finally {
      setLoading(false);
    }
  };

  // ================= FORMAT TIMER =================
  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

  return (
    <div className="otp-container">
      <div className="otp-card">
        <h1>RELOOP 🔄</h1>

        <p className="sub">OTP sent to</p>

        <h3>{email || "No email found"}</h3>

        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          maxLength={6}
          onChange={(e) => setOtp(e.target.value)}
          className="input"
        />

        <button
          onClick={verifyOtp}
          className="btn"
          disabled={loading}
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </button>

        <p className="timer">
          Resend in: {minutes}:{seconds.toString().padStart(2, "0")}
        </p>

        <button
          onClick={resendOtp}
          disabled={!canResend || loading}
          className="btn resend"
        >
          Resend OTP
        </button>

        {msg && <p className="msg">{msg}</p>}
      </div>

      <style>{css}</style>
    </div>
  );
}

// ================= CSS =================

const css = `
*{
  margin:0;
  padding:0;
  box-sizing:border-box;
  font-family:Arial, Helvetica, sans-serif;
}

.otp-container{
  width:100%;
  height:100vh;
  display:flex;
  justify-content:center;
  align-items:center;
  background:
    radial-gradient(circle at top,#102040,#000);
}

.otp-card{
  width:380px;
  padding:35px;
  border-radius:20px;
  background:rgba(255,255,255,0.08);
  backdrop-filter:blur(18px);
  border:1px solid rgba(0,255,136,0.25);
  text-align:center;
  color:white;
  box-shadow:0 0 30px rgba(0,255,136,0.1);
}

.otp-card h1{
  margin-bottom:10px;
  color:#00ff88;
}

.sub{
  opacity:0.8;
  margin-bottom:5px;
}

.otp-card h3{
  margin-bottom:20px;
  word-break:break-word;
}

.input{
  width:100%;
  padding:14px;
  border:none;
  outline:none;
  border-radius:12px;
  background:rgba(0,0,0,0.6);
  color:#00ff88;
  font-size:16px;
  margin-bottom:15px;
}

.input::placeholder{
  color:#aaa;
}

.btn{
  width:100%;
  padding:14px;
  border:none;
  border-radius:12px;
  cursor:pointer;
  font-weight:bold;
  font-size:15px;
  transition:0.3s;
  background:linear-gradient(90deg,#00ff88,#00c2ff);
  color:black;
}

.btn:hover{
  transform:translateY(-2px);
}

.btn:disabled{
  opacity:0.5;
  cursor:not-allowed;
}

.resend{
  margin-top:10px;
}

.timer{
  margin-top:15px;
  opacity:0.8;
}

.msg{
  margin-top:15px;
  color:#00ff88;
  font-weight:bold;
}
`;