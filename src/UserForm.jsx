import React, { useEffect, useState } from "react";

const UserForm = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
  });

  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const res = await fetch("http://localhost:5000/api/users");
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    setForm({ username: "", email: "" });
    fetchUsers();
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="page">
      <div className="container">

        <div className="card">
          <h1>Create User</h1>

          <form onSubmit={handleSubmit} className="form">
            <label>Username</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Username"
            />

            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
            />

            <button type="submit">Submit</button>
          </form>
        </div>

        <div className="card">
          <h2>Users</h2>

          <div className="users-list">
            {users.data?.length > 0 ? (
              users.data.map((user) => (
                <div className="user-item" key={user.id}>
                  <p className="username">{user.username}</p>
                  <p className="email">{user.email}</p>
                </div>
              ))
            ) : (
              <p className="empty">No users found.</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default UserForm;
