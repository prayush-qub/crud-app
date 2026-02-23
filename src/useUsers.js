import { useEffect, useState } from "react";
const API_URL = "https://jsonplaceholder.typicode.com/users";
export function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      setUsers(data.slice(0, 5));
    } catch (err) {
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const addUser = async (name) => {
    const newUser = { id: Date.now(), name };
    setUsers(prev => [...prev, newUser]); 

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name })
      });

      if (!res.ok) throw new Error("Failed to create user");
    } catch (err) {
      setUsers(prev => prev.filter(user => user.id !== newUser.id)); // rollback
      setError(err.message);
    }
  };
  const updateUser = async (id, name) => {
    const oldUser = users.find(u => u.id === id);
    setUsers(prev => prev.map(u => u.id === id ? { ...u, name } : u)); 

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name })
      });
      if (!res.ok) throw new Error("Failed to update user");
    } catch (err) {
      setUsers(prev => prev.map(u => u.id === id ? oldUser : u)); 
      setError(err.message);
    }
  };
  const deleteUser = async (id) => {
    const removedUser = users.find(u => u.id === id);
    setUsers(prev => prev.filter(u => u.id !== id));

    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete user");
    } catch (err) {
      setUsers(prev => [...prev, removedUser]); 
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return {
    users,
    loading,
    error,
    fetchUsers,
    addUser,
    updateUser,
    deleteUser,
    setError
  };
}
