// src/pages/user/UserHome.js
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function UserHome() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // LOAD LOGGED-IN USER
  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      navigate("/userlogin"); // not logged in → redirect to user login
      return;
    }

    setUser(JSON.parse(savedUser));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/userlogin");
  };

  return (
    <div className="container" style={{ marginTop: "40px" }}>
      <h2>Welcome back, {user?.username || "User"}!</h2>
      <p style={{ marginTop: "10px", color: "#555" }}>
        Manage your profile and student list quickly from here.
      </p>

      {/* Quick Actions */}
      <div style={{ marginTop: "30px" }}>
        <h3>Quick Actions</h3>

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            marginTop: "15px",
          }}
        >
          <Link to="/user/students">
            <button style={btnStyle}>View Student List</button>
          </Link>

          <Link to="/user/profile">
            <button style={btnStyle}>My Profile</button>
          </Link>

          <button onClick={handleLogout} style={logoutStyle}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

// Simple button styling
const btnStyle = {
  padding: "12px 25px",
  backgroundColor: "#6e4bbf",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  transition: "background-color 0.3s",
};

const logoutStyle = {
  padding: "12px 25px",
  backgroundColor: "#e74c3c",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  transition: "background-color 0.3s",
};

// Optional hover effects
btnStyle[':hover'] = { backgroundColor: "#59329c" };
logoutStyle[':hover'] = { backgroundColor: "#c0392b" };
