import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function CreateStudent() {
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [phone, setPhone] = useState("");
  const [validation, setValidation] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Data to be sent to the backend
    const studentData = { name, place, phone }; 

    // 🌟 THE KEY CHANGE: Target the Node.js/Express server on port 3001
    fetch("http://localhost:3001/api/students", {
      method: "POST",
      headers: {
        // Essential to tell the server the body is JSON
        "content-type": "application/json", 
      },
      body: JSON.stringify(studentData),
    })
      .then((response) => {
        // Check for HTTP error status codes (e.g., 500 from the backend)
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json(); // If the response is OK (201 status from Node.js)
      })
      .then((data) => {
        alert("Student saved successfully!");
        // The Node.js server responded with a success message/data
        console.log("Response from server:", data); 
        navigate("/admin/students");
      })
      .catch((err) => {
        console.error("Fetch Error:", err.message);
        alert("Failed to save student. Check server terminal for details.");
      });
  };

  return (
    <div className="container">
      <h2>Add New Student</h2>
      <form onSubmit={handleSubmit}>
        {/* ... (Input fields for name, place, and phone remain the same) ... */}
        
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          onMouseDown={() => setValidation(true)}
        />
        {name.length === 0 && validation && (
          <span className="errorMsg">Please enter your name</span>
        )}

        <label htmlFor="place">Place:</label>
        <input
          type="text"
          required
          value={place}
          onChange={(e) => setPlace(e.target.value)}
          onMouseDown={() => setValidation(true)}
        />
        {place.length === 0 && validation && (
          <span className="errorMsg">Please enter your place</span>
        )}

        <label htmlFor="phone">Phone:</label>
        <input
          type="text"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          onMouseDown={() => setValidation(true)}
        />
        {phone.length === 0 && validation && (
          <span className="errorMsg">Please enter your number</span>
        )}

        <div>
          <button className="btn btn-save">Save</button>
          <Link to="/admin/students" className="btn btn-back">
            Back
          </Link>
        </div>
      </form>
    </div>
  );
}