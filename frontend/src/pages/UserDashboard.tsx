import { useEffect, useState } from "react";

export default function UserDashboard() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem("user");
    if (data) setUser(JSON.parse(data));
  }, []);

  return (
    <div className="dash-container">
     

      <div className="main">
        <h1>Welcome {user?.firstName} 👋</h1>
      
      </div>

      <style>{css}</style>
    </div>
  );
}

const css = `
.dash-container{display:flex;height:100vh;background:#0b1220;color:white}
.sidebar{width:220px;background:#0f172a;padding:20px}
.sidebar h2{color:#00ff88}
.sidebar button{display:block;width:100%;margin:10px 0;background:none;border:none;color:#ccc;text-align:left}
.main{padding:40px}
.main h1{color:#00ff88}
`;