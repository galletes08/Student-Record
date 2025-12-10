// studentdata/src/editstudent.js
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const API_URL = "http://localhost:3001";

export default function EditStudent() {
  // Router is defined as: <Route path="/students/edit/:studentid" ... />
  const { studentid } = useParams();
  
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [validation, setValidation] = useState(false);
  const navigate = useNavigate();

  // ... (The rest of your logic remains the same and is correct) ...
  
// Inside editstudent.js
useEffect(() => {
    if (!studentid) return;
    setLoading(true);
    setError("");

    fetch(`${API_URL}/api/students/${studentid}`)
        .then((res) => {
            // Check for non-200 status codes (like 404) immediately
            if (!res.ok) throw new Error(`HTTP status: ${res.status}`);
            return res.json();
        })
        .then((data) => {
            if (!data) { // Check if the response body is empty/null
                throw new Error("Received empty data for student.");
            }
            
            // Your robust ID setting
            setId(data.student_id || data.internal_id || data.id || "");
            setName(data.name ?? "");
            setPlace(data.place ?? "");
            setPhone(data.phone ?? "");
            
            setLoading(false); // ✅ This line executes only on success
        })
        .catch((err) => {
            console.error("Fetch Error:", err.message);
            setError(`Failed to fetch student data: ${err.message}`);
            setLoading(false); // ✅ This line ensures loading stops on error
        });
}, [studentid]);

  // ... (rest of the component) ...
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const studentData = { name, place, phone }; 
    fetch(`${API_URL}/api/students/${studentid}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(studentData),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP status: ${res.status}`);
        alert("Student Data Updated successfully");
        navigate("/admin/students");
      })
      .catch((err) => {
        console.error("Update Error:", err.message);
        alert("Failed to update student data. Check server logs.");
      });
  };

  return (
    <div className="container">
      <h2>Edit Student Details</h2>
      {loading && <p>Loading student data...</p>}
      {error && <p className="errorMsg">{error}</p>}
      {!loading && !error && (
        <form onSubmit={handleSubmit}>
          {/* ... form content ... */}
          <label htmlFor="id">ID:</label>
          <input type="text" id="id" name="id" required value={id} readOnly />
          {id.length === 0 && validation && (
            <span className="errorMsg">ID is missing</span>
          )}

          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            onMouseDown={() => setValidation(true)}
          />
          {name.length === 0 && validation && (
            <span className="errorMsg">Please Enter your name</span>
          )}

          <label htmlFor="place">Place:</label>
          <input
            type="text"
            id="place"
            name="place"
            required
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            onMouseDown={() => setValidation(true)}
          />
          {place.length === 0 && validation && (
            <span className="errorMsg">Please Enter your place</span>
          )}

          <label htmlFor="phone">Phone:</label>
          <input
            type="text"
            id="phone"
            name="phone"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onMouseDown={() => setValidation(true)}
          />
          {phone.length === 0 && validation && (
            <span className="errorMsg">Please Enter your mobile number</span>
          )}

          <div>
            <button className="btn btn-save">Update</button>
            <Link to="/admin/students" className="btn btn-back">
              Back
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}