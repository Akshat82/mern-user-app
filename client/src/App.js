import React, { useEffect, useState } from "react";
import axios from "axios";
import UserCard from "./UserCard";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:5000/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const addUser = async () => {
    await axios.post("http://localhost:5000/users", {
      name,
      email
    });
    setName("");
    setEmail("");
    fetchUsers();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User App</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={addUser}>Add User</button>

      <hr />

      {users.map((u) => (
        <UserCard key={u._id} name={u.name} email={u.email} />
      ))}
    </div>
  );
}

export default App;