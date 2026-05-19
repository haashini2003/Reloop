import { useEffect, useState } from "react";

export default function MarketHome() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/items")
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>RELOOP MARKET 🔄</h1>

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        {items.map((item, index) => (
          <div
            key={index}
            style={{
              padding: 15,
              borderRadius: 12,
              border: "1px solid #00ff88",
              width: 200,
              background: "#111",
              color: "#fff"
            }}
          >
            <h3>{item.name}</h3>
            <p>{item.description || "No description"}</p>
            <p style={{ color: "#00ff88" }}>
              ₹ {item.price || "0"}
            </p>
            <small>{item.category || "General"}</small>
          </div>
        ))}
      </div>
    </div>
  );
}