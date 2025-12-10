import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../Auth.css"; // <-- add this

const API_URL = "http://localhost:3001";

export default function UserLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_URL}/api/auth/userlogin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (res.ok) {
        const data = await res.json();
        // Save user data to localStorage so UserHome can access it
        // Save the complete user object from server response (includes id)
        localStorage.setItem("user", JSON.stringify(data.user));
        alert("Login successful!");
        navigate("/home");
      } else {
        const err = await res.json().catch(() => ({}));
        alert(err.error || "Invalid username or password");
      }
    } catch (error) {
      console.error("Network Error:", error);
      alert("Could not connect to the server. Check if Node.js is running.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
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

          <button className="btn-submit">Login</button>

          <p className="switch-text">
            Don't have an account?{" "}
            <Link to="/usersignup" className="link">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
