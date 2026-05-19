export default function AdminDashboard() {
  return (
    <div>

      <h1>Admin Dashboard 👑</h1>

      <div className="cards">

        <div className="card">Users: 1200</div>
        <div className="card">Orders: 340</div>
        <div className="card">Revenue: $12K</div>
        <div className="card">Reports: 24</div>

      </div>

      <style>{css}</style>
    </div>
  );
}

const css = `
.cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
  margin-top: 20px;
}

.card {
  padding: 20px;
  background: rgba(255,255,255,0.1);
  border-radius: 12px;
}
`;