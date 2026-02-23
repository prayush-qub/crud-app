import React, { useState } from "react";
import { useUsers } from "./useUsers";

export default function App() {
  const { users, loading, error, addUser, updateUser, deleteUser, setError } = useUsers();

  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = () => {
    if (!name.trim()) {
      setError("Name cannot be empty");
      return;
    }

    if (editingId) {
      updateUser(editingId, name);
      setEditingId(null);
    } else {
      addUser(name);
    }

    setName("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Production-Ready CRUD App</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
      <button onClick={handleSubmit}>
        {editingId ? "Update" : "Add"}
      </button>

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <ul>
          {users.map(user => (
            <li key={user.id}>
              {user.name}
              <button onClick={() => {
                setEditingId(user.id);
                setName(user.name);
              }}>
                Edit
              </button>
              <button onClick={() => deleteUser(user.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
