import { useEffect, useState } from "react";

export default function ActiveDevices() {
  const [devices, setDevices] = useState<string[]>([]);
  const [currentDevice, setCurrentDevice] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const getDeviceId = () => localStorage.getItem("deviceId");

  useEffect(() => {
    fetch(`http://localhost:5000/devices/${user.email}`, {
      headers: {
        "device-id": getDeviceId() || ""
      }
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setDevices(data.devices);
          setCurrentDevice(data.currentDevice);
        }
      });
  }, []);

  const logoutDevice = async (deviceId: string) => {
    await fetch("http://localhost:5000/logout-device", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: user.email,
        deviceId
      })
    });

    setDevices(devices.filter(d => d !== deviceId));
  };

  return (
    <div className="container">

      <div className="card">

        <h1>🔐 Active Devices</h1>
        <p>Manage your logged-in devices</p>

        {devices.map((d, i) => (
          <div key={i} className="device">

            <div>
              <p>
                {d === currentDevice ? "🟢 This Device" : "🖥 Other Device"}
              </p>

              <small>{d}</small>
            </div>

            {d !== currentDevice && (
              <button onClick={() => logoutDevice(d)}>
                Logout
              </button>
            )}

          </div>
        ))}

      </div>

      <style>{css}</style>
    </div>
  );
}

/* ===== CSS ===== */
const css = `
.container{
  height:100vh;
  display:flex;
  justify-content:center;
  align-items:center;
  background: radial-gradient(circle,#0f172a,#020617);
  color:white;
}

.card{
  width:400px;
  padding:30px;
  border-radius:20px;
  background:rgba(255,255,255,0.06);
  backdrop-filter:blur(20px);
  border:1px solid rgba(0,255,136,0.3);
}

h1{
  color:#00ff88;
}

.device{
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:10px;
  margin-top:10px;
  background:rgba(0,0,0,0.4);
  border-radius:10px;
}

button{
  padding:6px 12px;
  border:none;
  border-radius:8px;
  background:#ff4d4d;
  color:white;
  cursor:pointer;
}
`;