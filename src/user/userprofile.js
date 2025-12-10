import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:3001";

export default function UserProfile() {
  const [profile, setProfile] = useState(null);
  const [user, setUser] = useState(null);
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Get saved user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (err) {
        console.error("Error parsing user from localStorage:", err);
        setError("Invalid user data. Please login again.");
      }
    }
  }, []);

  useEffect(() => {
    if (!user || !user.id) {
      setError("User ID not found. Please login again.");
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await fetch(`${API_URL}/api/profile/${user.id}`);
        console.log("Response status:", res.status);

        if (!res.ok) {
          const errorData = await res.json().catch(() => ({}));
          throw new Error(errorData.message || "Failed to fetch profile");
        }

        const data = await res.json();
        console.log("Profile data:", data);
        setProfile(data);
        setError(""); // Clear any previous errors
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message || "Failed to load profile. Please try again.");
      }
    };

    fetchProfile();
  }, [user]);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setMessage(""); // reset previous message

    if (!user || !user.id) {
      setMessage("User not found. Please login again.");
      return;
    }

    if (!oldPass || !newPass) {
      setMessage("Please fill in both fields.");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/change-password/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ oldPass, newPass }),
      });

      const data = await res.json();
      setMessage(data.message || data.error || "Password update failed.");
      setOldPass("");
      setNewPass("");
    } catch (err) {
      console.error("Password change error:", err);
      setMessage("Error updating password. Try again.");
    }
  };

  if (!user) {
    return (
      <div className="container" style={{ marginTop: "40px", textAlign: "center" }}>
        <h2 style={{ color: "#dc3545" }}>Please login first.</h2>
        <button onClick={() => navigate("/userlogin")} className="btn btn-primary" style={{ marginTop: "20px" }}>
          Go to Login
        </button>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ marginTop: "40px" }}>
        <h3 style={{ color: "#dc3545", textAlign: "center" }}>{error}</h3>
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button onClick={() => navigate("/home")} className="btn btn-primary">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="container" style={{ marginTop: "40px", textAlign: "center" }}>
        <h3>Loading profile...</h3>
        <div style={{ marginTop: "20px" }}>
          <button onClick={() => navigate("/home")} className="btn btn-primary">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ marginTop: "40px" }}>
      {/* Back Button */}
      <div style={{ marginBottom: "20px" }}>
        <button 
          onClick={() => navigate("/home")} 
          className="btn btn-primary"
          style={{ 
            backgroundColor: "#6e4bbf",
            padding: "8px 16px",
            fontSize: "14px"
          }}
        >
          ← Back to Home
        </button>
      </div>

      <h2>My Profile</h2>

      {/* Profile Information Section */}
      <div 
        style={{ 
          marginTop: "30px", 
          padding: "25px",
          backgroundColor: "#f8f9fa",
          borderRadius: "8px",
          border: "1px solid #e9ecef"
        }}
      >
        <h3 style={{ color: "#674188", marginBottom: "20px", fontSize: "20px" }}>
          Profile Information
        </h3>
        <div style={{ lineHeight: "35px", fontSize: "16px" }}>
          <p style={{ marginBottom: "15px" }}>
            <strong style={{ color: "#674188", minWidth: "120px", display: "inline-block" }}>
              Username:
            </strong>
            <span style={{ color: "#131842" }}>{profile.username}</span>
          </p>
          {profile.email && (
            <p style={{ marginBottom: "15px" }}>
              <strong style={{ color: "#674188", minWidth: "120px", display: "inline-block" }}>
                Email:
              </strong>
              <span style={{ color: "#131842" }}>{profile.email}</span>
            </p>
          )}
          {user?.full_name && (
            <p style={{ marginBottom: "15px" }}>
              <strong style={{ color: "#674188", minWidth: "120px", display: "inline-block" }}>
                Full Name:
              </strong>
              <span style={{ color: "#131842" }}>{user.full_name}</span>
            </p>
          )}
        </div>
      </div>

      {/* Change Password Section */}
      <div style={{ marginTop: "40px" }}>
        <h3 style={{ color: "#674188", marginBottom: "20px", fontSize: "20px" }}>
          Change Password
        </h3>

        <form 
          onSubmit={handlePasswordChange} 
          style={{ 
            marginTop: "20px",
            padding: "25px",
            backgroundColor: "#f8f9fa",
            borderRadius: "8px",
            border: "1px solid #e9ecef"
          }}
        >
          <div style={{ marginBottom: "20px" }}>
            <label style={{ 
              display: "block", 
              marginBottom: "8px", 
              fontWeight: "bold",
              color: "#131842"
            }}>
              Old Password
            </label>
            <input
              type="password"
              required
              value={oldPass}
              onChange={(e) => setOldPass(e.target.value)}
              style={{
                width: "100%",
                maxWidth: "400px",
                padding: "12px",
                fontSize: "16px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                outline: "none",
                transition: "border-color 0.3s"
              }}
              onFocus={(e) => e.target.style.borderColor = "#674188"}
              onBlur={(e) => e.target.style.borderColor = "#ccc"}
            />
          </div>

          <div style={{ marginBottom: "25px" }}>
            <label style={{ 
              display: "block", 
              marginBottom: "8px", 
              fontWeight: "bold",
              color: "#131842"
            }}>
              New Password
            </label>
            <input
              type="password"
              required
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              style={{
                width: "100%",
                maxWidth: "400px",
                padding: "12px",
                fontSize: "16px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                outline: "none",
                transition: "border-color 0.3s"
              }}
              onFocus={(e) => e.target.style.borderColor = "#674188"}
              onBlur={(e) => e.target.style.borderColor = "#ccc"}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary"
            style={{
              backgroundColor: "#6e4bbf",
              padding: "12px 30px",
              fontSize: "16px",
              fontWeight: "500",
              cursor: "pointer",
              transition: "background-color 0.3s, transform 0.2s"
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#533366";
              e.target.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "#6e4bbf";
              e.target.style.transform = "translateY(0)";
            }}
          >
            Update Password
          </button>
        </form>

        {/* Message Display */}
        {message && (
          <div 
            style={{ 
              marginTop: "20px",
              padding: "15px",
              borderRadius: "6px",
              backgroundColor: message.includes("successfully") || message.includes("success") 
                ? "#d4edda" 
                : "#f8d7da",
              color: message.includes("successfully") || message.includes("success")
                ? "#155724"
                : "#721c24",
              border: `1px solid ${message.includes("successfully") || message.includes("success")
                ? "#c3e6cb"
                : "#f5c6cb"}`,
              fontWeight: "500"
            }}
          >
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
