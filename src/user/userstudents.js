import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


const API_URL = "http://localhost:3001";

export default function UserStudents() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/api/students`)
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch(() => alert("Failed to load students."));
  }, []);

  return (
    <div className="container" style={{ marginTop: "20px" }}>
      <h2>Student List</h2>

      <table style={{ width: "100%", marginTop: "20px", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Name</th>
            <th>Place</th>
            <th>Phone</th>
          </tr>
        </thead>

        <tbody>
          {students.map((item) => (
            <tr key={item.student_id}>
              <td>{item.student_id}</td>
              <td>{item.name}</td>
              <td>{item.place}</td>
              <td>{item.phone}</td>
            </tr>
          ))}
        </tbody>
  <Link
  to="/home"
  style={{
    display: "inline-block",
    padding: "10px 15px",
    border: "none",
    cursor: "pointer",
    borderRadius: "4px",
    textDecoration: "none",
    color: "#FFFFFF",
    fontSize: "14px",
    transition: "background-color 0.3s, transform 0.2s",
    marginRight: "15px",
    backgroundColor: "#db1a1aff",
    marginTop: "20px",
  }}
>
  Back
</Link>

      </table>
    </div>
  );
}
