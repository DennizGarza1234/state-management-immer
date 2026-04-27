import React, { useState } from "react";
import { useImmer } from "use-immer";

export default function ShoppingListWithImmer() {
  const [shoppingList, updateShoppingList] = useImmer([]);

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");

  const addItem = () => {
    if (!name.trim()) return;

    updateShoppingList((draft) => {
      draft.push({
        id: Date.now(),
        name,
        quantity: Number(quantity),
        details: {
          category,
          notes,
        },
      });
    });

    setName("");
    setQuantity(1);
    setCategory("");
    setNotes("");
  };

  // ✏️ Update Item
  const updateItem = (id, newNotes) => {
    updateShoppingList((draft) => {
      const item = draft.find((i) => i.id === id);
      if (item) {
        item.details.notes = newNotes;
      }
    });
  };

  const increaseQty = (id) => {
    updateShoppingList((draft) => {
      const item = draft.find((i) => i.id === id);
      if (item) item.quantity += 1;
    });
  };

  const decreaseQty = (id) => {
    updateShoppingList((draft) => {
      const item = draft.find((i) => i.id === id);
      if (item && item.quantity > 1) item.quantity -= 1;
    });
  };

  // 🗑️ Remove Item
  const removeItem = (id) => {
    updateShoppingList((draft) => {
      const index = draft.findIndex((i) => i.id === id);
      if (index !== -1) draft.splice(index, 1);
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛒 Shopping List (useImmer)</h2>

      {/* INPUT SECTION */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <input
          placeholder="Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <button onClick={addItem}>Add Item</button>
      </div>

      {/* LIST */}
      {shoppingList.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{item.name}</h3>
          <p>Category: {item.details.category}</p>
          <p>Notes: {item.details.notes}</p>

          <p>Quantity: {item.quantity}</p>

          <button onClick={() => increaseQty(item.id)}>+</button>
          <button onClick={() => decreaseQty(item.id)}>-</button>

          <button onClick={() => removeItem(item.id)}>Delete</button>

          <br />

          <input
            placeholder="Update notes"
            onBlur={(e) => updateItem(item.id, e.target.value)}
          />
        </div>
      ))}
    </div>
  );
}