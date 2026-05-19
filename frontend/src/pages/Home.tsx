import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="hero-section">

        <h1>WELCOME TO <span>RELOOP</span> 🔄</h1>
        <p>Buy • Sell • Reuse • Reimagine</p>

        <div className="cta">
          <button className="primary" onClick={() => navigate("/login")}>
            Login
          </button>

          <button className="secondary" onClick={() => navigate("/register")}>
            Register
          </button>
        </div>

      </div>
    </div>
  );
}