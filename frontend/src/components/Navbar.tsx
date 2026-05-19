import { useState } from "react";

type Props = {
  dark: boolean;
  setDark: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Navbar({ dark, setDark }: Props) {
  const [showServices, setShowServices] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showContact, setShowContact] = useState(false);

  return (
    <div className="navbar">

      {/* LEFT LOGO */}
      <div className="logo">
        🔥 RELOOP
      </div>

      {/* RIGHT MENU */}
      <div className="nav-right">

        <span onClick={() => window.location.reload()}>Home</span>

        <div
          className="menu"
          onMouseEnter={() => setShowServices(true)}
          onMouseLeave={() => setShowServices(false)}
        >
          Services
          {showServices && (
            <div className="dropdown">
              <p>♻ Buy & Sell</p>
              <p>📊 Tracking</p>
              <p>🚀 Recycling</p>
            </div>
          )}
        </div>

        <div
          className="menu"
          onMouseEnter={() => setShowAbout(true)}
          onMouseLeave={() => setShowAbout(false)}
        >
          About Us
          {showAbout && (
            <div className="dropdown">
              <p>🌍 Platform</p>
              <p>💡 Mission</p>
              <p>📈 Growth</p>
            </div>
          )}
        </div>

        <div
          className="menu"
          onMouseEnter={() => setShowContact(true)}
          onMouseLeave={() => setShowContact(false)}
        >
          Contact
          {showContact && (
            <div className="dropdown">
              <p>📞 +94 712345678</p>
              <p>📧 support@reloop.com</p>
              <p>🌐 www.reloop.com</p>
              <p>📘 Facebook</p>
              <p>📸 Instagram</p>
            </div>
          )}
        </div>

        <span>Career</span>

        {/* THEME TOGGLE */}
        <button className="theme-btn" onClick={() => setDark(!dark)}>
          {dark ? "🌙" : "☀"}
        </button>

      </div>

      <style>{css}</style>
    </div>
  );
}

const css = `
.navbar {
  height: 60px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  background: #0f172a;
  color: white;
}

.logo {
  font-size: 20px;
  font-weight: bold;
  color: #00ff88;
  letter-spacing: 2px;
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 22px;
}

.nav-right span,
.menu {
  cursor: pointer;
  position: relative;
  transition: 0.3s;
}

.nav-right span:hover,
.menu:hover {
  color: #00ff88;
}

.dropdown {
  position: absolute;
  top: 35px;
  background: #1f2937;
  padding: 10px;
  border-radius: 10px;
  min-width: 180px;
  z-index: 10;
}

.theme-btn {
  background: #00ff88;
  border: none;
  padding: 6px 10px;
  border-radius: 8px;
  cursor: pointer;
}
`;