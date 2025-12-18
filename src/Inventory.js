import React, { useState, useEffect } from "react";
import "./Inventory.css";

function Inventory() {
  const [item, setItem] = useState("");
  const [quantity, setQuantity] = useState("");
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const res = await fetch("http://localhost:5000/items");
    const data = await res.json();
    setItems(data);
  };

  const addItem = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ item, quantity })
    });

    setItem("");
    setQuantity("");
    fetchItems();
  };

  const deleteItem = async (id) => {
    await fetch(`http://localhost:5000/items/${id}`, {
      method: "DELETE"
    });
    fetchItems();
  };

  return (
    <div>
      <h1>Inventory Management</h1>

      <form onSubmit={addItem}>
        <input
          placeholder="Item name"
          value={item}
          onChange={(e) => setItem(e.target.value)}
        />
        <br /><br />

        <input
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <br /><br />

        <button>Add Item</button>
      </form>

      <h2>Inventory List</h2>

      <table border="1">
        <tr>
          <th>Item</th>
          <th>Quantity</th>
          <th>Action</th>
        </tr>

        {items.map((i, index) => (
          <tr key={index}>
            <td>{i.item}</td>
            <td>{i.quantity}</td>
            <td>
              <button onClick={() => deleteItem(index)}>Delete</button>
            </td>
          </tr>
        ))}
      </table>
    </div>
  );
}

export default Inventory;


