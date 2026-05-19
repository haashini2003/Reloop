type Props = {
  role: "user" | "admin";
  onLogout: () => void;
};

export default function Sidebar({ role, onLogout }: Props) {
  return (
    <div className="sidebar">

      {/* TOP BRAND */}
      <div className="top">
        <div className="brand">♻ RELOOP</div>

        <div className={`badge ${role}`}>
          {role === "admin" ? "ADMIN" : "USER"}
        </div>
      </div>

      {/* MENU */}
      <div className="menu">
        <p>📊 Dashboard</p>

        {role === "admin" && (
          <>
            <p>👥 Users</p>
            <p>📈 Reports</p>
            <p>⚙ Settings</p>
          </>
        )}

        {role === "user" && (
          <>
            <p>🧾 My Activity</p>
            <p>⚙ Settings</p>
          </>
        )}
      </div>

      {/* LOGOUT */}
      <div className="bottom">
        <button className="logout" onClick={onLogout}>
          🚪 Logout
        </button>
      </div>

      <style>{css}</style>
    </div>
  );
}

const css = `
.sidebar {
  width: 260px;
  height: 100vh;
  background: linear-gradient(180deg, #0f172a, #0b1220);
  display: flex;
  flex-direction: column;
  padding: 18px;
  color: white;
}

/* TOP */
.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.brand {
  font-size: 18px;
  font-weight: bold;
  color: #00ff88;
  letter-spacing: 1px;
}

.badge {
  font-size: 11px;
  padding: 4px 8px;
  border-radius: 6px;
  text-transform: uppercase;
}

.badge.admin {
  background: #ef4444;
}

.badge.user {
  background: #3b82f6;
}

/* MENU */
.menu {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.menu p {
  padding: 10px;
  border-radius: 8px;
  cursor: pointer;
  color: #cbd5e1;
  transition: 0.2s;
}

.menu p:hover {
  background: #1f2937;
  color: #00ff88;
  transform: translateX(3px);
}

/* BOTTOM */
.bottom {
  margin-top: auto;
}

.logout {
  width: 100%;
  padding: 10px;
  background: #ef4444;
  border: none;
  border-radius: 10px;
  color: white;
  cursor: pointer;
  font-weight: bold;
  transition: 0.2s;
}

.logout:hover {
  background: #dc2626;
  transform: scale(1.02);
}
`;