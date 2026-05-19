import { useState } from "react";

export default function Profile() {
  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

  const [name, setName] = useState(storedUser.name);
  const [email, setEmail] = useState(storedUser.email);

  const save = () => {
    const updated = { ...storedUser, name, email };
    localStorage.setItem("user", JSON.stringify(updated));
    alert("Profile updated!");
  };

  return (
    <div style={{ padding: "30px", color: "white" }}>
      <h1>👤 Profile</h1>

      <input value={name} onChange={(e) => setName(e.target.value)} />
      <br /><br />

      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <br /><br />

      <button onClick={save}>Save</button>
    </div>
  );
}