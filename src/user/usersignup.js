import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Auth.css"; // same design file as login

const API_URL = "http://localhost:3001";

export default function UserSignup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    const newUser = { username, password };

    const res = await fetch(`${API_URL}/api/auth/usersignup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });

    if (res.ok) {
      alert("Account created successfully!");
      navigate("/userlogin");
    } else {
      const err = await res.json().catch(() => ({}));
      alert(err.error || "Signup failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Sign Up</h2>

        <form onSubmit={handleSignup}>
          <label>Username</label>
          <input
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn-submit">Create Account</button>

          <p className="switch-text">
            Already have an account?{" "}
            <Link to="/userlogin" className="link">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
