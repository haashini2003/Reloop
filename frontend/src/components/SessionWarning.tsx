export default function SessionWarning({ onStay }: any) {
  return (
    <div className="session-box">

      <div className="session-card">
        <h2>⚠ Session Expiring Soon</h2>
        <p>You will be logged out in 1 minute due to inactivity.</p>

        <button onClick={onStay}>
          Stay Logged In
        </button>
      </div>

      <style>{css}</style>
    </div>
  );
}

const css = `
.session-box{
  position:fixed;
  top:0;
  left:0;
  width:100%;
  height:100%;
  background:rgba(0,0,0,0.7);
  display:flex;
  justify-content:center;
  align-items:center;
  z-index:9999;
}

.session-card{
  background:#0f172a;
  padding:30px;
  border-radius:15px;
  text-align:center;
  border:1px solid rgba(0,255,136,0.3);
  color:white;
}

.session-card h2{
  color:#ffcc00;
}

.session-card button{
  margin-top:15px;
  padding:10px 20px;
  background:linear-gradient(90deg,#00ff88,#00c2ff);
  border:none;
  border-radius:10px;
  cursor:pointer;
}
`;