import { useEffect, useState } from "react";

export default function Analysis() {

  const [data, setData] = useState({
    users: 0,
    posts: 0,
    revenue: 0,
    devices: 0
  });

  useEffect(() => {
    // 🔥 later connect backend API here
    setData({
      users: 128,
      posts: 54,
      revenue: 3200,
      devices: 3
    });
  }, []);

  return (
    <div className="analysis">

      <h1 className="title">📊 Analysis Dashboard</h1>
      <p className="subtitle">Real-time system insights</p>

      {/* STATS GRID */}
      <div className="grid">

        <div className="card">
          <h3>Users</h3>
          <p>{data.users}</p>
        </div>

        <div className="card">
          <h3>Posts</h3>
          <p>{data.posts}</p>
        </div>

        <div className="card">
          <h3>Revenue</h3>
          <p>${data.revenue}</p>
        </div>

        <div className="card">
          <h3>Active Devices</h3>
          <p>{data.devices}</p>
        </div>

      </div>

      {/* GRAPH SECTION */}
      <div className="chart">
        <h2>📈 Growth Overview</h2>
        <div className="fakeGraph"></div>
      </div>

      <style>{css}</style>
    </div>
  );
}

/* ================= CSS ================= */
const css = `
.analysis{
  padding:20px;
  color:white;
  box-sizing:border-box;
}

.title{
  font-size:28px;
  color:#00ff88;
  margin-bottom:5px;
}

.subtitle{
  color:#00c2ff;
  margin-bottom:20px;
}

/* GRID */
.grid{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:15px;
}

.card{
  background:rgba(255,255,255,0.06);
  padding:20px;
  border-radius:15px;
  border:1px solid rgba(0,255,136,0.2);
  text-align:center;
  backdrop-filter:blur(10px);
}

.card h3{
  color:#00c2ff;
  margin-bottom:10px;
}

.card p{
  font-size:22px;
  color:#00ff88;
}

/* CHART BOX */
.chart{
  margin-top:30px;
  padding:20px;
  background:rgba(255,255,255,0.04);
  border-radius:15px;
}

.fakeGraph{
  height:200px;
  margin-top:10px;
  border-radius:10px;
  background:linear-gradient(90deg,#00ff88,#00c2ff);
  opacity:0.25;
}

/* RESPONSIVE */
@media (max-width: 768px){
  .grid{
    grid-template-columns:repeat(2,1fr);
  }

  .card p{
    font-size:18px;
  }
}
`;

 