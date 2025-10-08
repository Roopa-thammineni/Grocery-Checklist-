import React, { useEffect, useState } from "react";
import "./GroceryList.css";

function GroceryList() {
  const [item, setItem] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/groceries")
      .then((res) => res.json())
      .then((data) => setTodos(data));
  }, []);

  const addOrUpdateTodo = async () => {
    if (item.trim() === "") return;
    if (editId) {
      const res = await fetch(`http://localhost:5000/api/groceries/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ item, quantity }),
      });
      const updated = await res.json();
      setTodos(todos.map((t) => (t._id === editId ? updated : t)));
      setEditId(null);
    } else {
      const res = await fetch("http://localhost:5000/api/groceries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ item, quantity }),
      });
      const newTodo = await res.json();
      setTodos([...todos, newTodo]);
    }
    setItem("");
    setQuantity(1);
  };

  const deleteTodo = async (id) => {
    await fetch(`http://localhost:5000/api/groceries/${id}`, {
      method: "DELETE",
    });
    setTodos(todos.filter((t) => t._id !== id));
  };

  const startEdit = (todo) => {
    setItem(todo.item);
    setQuantity(todo.quantity);
    setEditId(todo._id);
  };

  return (
    <div className="grocery-page">
      <header className="header">
        <h1>Grocery Checklist </h1>
        <p>Remember what you want to buy before you forget!</p>
      </header>

      <main className="main-section">
        <div className="input-section">
          <input
            type="text"
            placeholder="Add grocery item"
            value={item}
            onChange={(e) => setItem(e.target.value)}
          />
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
          <button onClick={addOrUpdateTodo}>
            {editId ? "Update" : "Add"}
          </button>
        </div>

        <div className="list-section">
          <h3>Stored Items</h3>
          {todos.length === 0 ? (
            <div className="no-items">No items in the list</div>
          ) : (
            <div className="grocery-list">
              {todos.map((todo) => (
                <div key={todo._id} className="grocery-item">
                  <span>
                    {todo.item} - {todo.quantity}
                  </span>
                  <div className="item-buttons">
                    <button className="edit-btn" onClick={() => startEdit(todo)}>
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => deleteTodo(todo._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default GroceryList;
