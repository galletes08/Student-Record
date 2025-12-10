import { useState } from "react";
import { Link } from "react-router-dom";

const API_URL = "http://localhost:3001";

export default function CreateAdmin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const submitAdmin = async (e) => {
    e.preventDefault();

    const res = await fetch(`${API_URL}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    alert(data.message);

    if (res.ok) {
      setUsername("");
      setPassword("");
    }
  };

  return (
    <div className="container"
           style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
            alignItems: "center",
       
        }}>
      <h2>Create Admin Account</h2>

      <form
        onSubmit={submitAdmin}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          width: "300px",
        }}
      >
        <input
          type="text"
          placeholder="Admin Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Admin Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="btn btn-primary">
          Create Admin
        </button>
    
            <Link to="/admin/students" className="btn btn-danger" style={{ textAlign: "center" }}> 
              Back
            </Link>
          
        
      </form>
    </div>
  );
}
