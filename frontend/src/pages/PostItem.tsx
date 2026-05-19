import { useState } from "react";

export default function PostItem() {

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "food",
    price: "",
    type: "sell"
  });

  const handle = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    await fetch("http://localhost:5000/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    alert("Item Posted 🚀");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Post Item</h2>

      <input name="title" placeholder="Title" onChange={handle} />
      <input name="description" placeholder="Description" onChange={handle} />

      <select name="category" onChange={handle}>
        <option value="food">Food</option>
        <option value="electronics">Electronics</option>
        <option value="clothes">Clothes</option>
        <option value="other">Other</option>
      </select>

      <input name="price" placeholder="Price" onChange={handle} />

      <select name="type" onChange={handle}>
        <option value="sell">Sell</option>
        <option value="donate">Donate</option>
      </select>

      <button onClick={submit}>Submit</button>
    </div>
  );
}