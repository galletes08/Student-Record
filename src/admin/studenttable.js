import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

const API_URL = "http://localhost:3001";

export default function StudentTable() {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Mock user (temporary)
  useEffect(() => {
    setUser({ username: "Admin" });
  }, []);

  // Fetch students from backend
  const fetchStudents = () => {
    fetch(`${API_URL}/api/students`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP status: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setStudents(data);
        setFilteredStudents(data); // default shown list
      })
      .catch((err) => console.log("Student fetch error:", err.message));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // 🔍 SEARCH FUNCTION
  useEffect(() => {
    const lower = searchTerm.toLowerCase();

    const results = students.filter((item) => {
      return (
        item.name?.toLowerCase().includes(lower) ||
        item.place?.toLowerCase().includes(lower) ||
        item.phone?.toLowerCase().includes(lower) ||
        (item.student_id + "").toLowerCase().includes(lower)
      );
    });

    setFilteredStudents(results);
  }, [searchTerm, students]);

  const logout = () => {
    alert("Logged out!");
    navigate("/login");
  };

  const DisplayDetails = (id) => navigate("/admin/students/details/" + id);

  const EditDetails = (id) => navigate("/admin/students/edit/" + id);

  const RemoveDetails = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      fetch(`${API_URL}/api/students/${id}`, {
        method: "DELETE",
      })
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP status: ${res.status}`);
          alert("Student deleted successfully!");
          fetchStudents();
        })
        .catch((err) => {
          console.error("Delete Error:", err.message);
          alert("Failed to delete student.");
        });
    }
  };

  const getStudentId = (student) =>
    student.student_id || student.internal_id || student.id;

  return (
    <div className="container">
      {/* HEADER */}
      <div
        className="header-user"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2 style={{ margin: 0 }}>Student Records</h2>

        {user && (
          <div
            className="user-section"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              background: "#f0f0f0",
              padding: "5px 15px",
              borderRadius: "8px",
            }}
          >
            <span className="user-name" style={{ fontWeight: "bold" }}>
              {user.username}
            </span>
            <i className="fa-solid fa-user" style={{ fontSize: "18px" }}></i>

            <button
              onClick={logout}
              style={{
                background: "#ff4d4d",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              <i className="fa-solid fa-right-from-bracket"></i> Logout
            </button>
          </div>
        )}
      </div>

      {/* SEARCH BAR */}
      <div
        style={{
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", gap: "10px" }}>
          <Link to="/admin/students/create" className="btn btn-add">
            Add new Student
          </Link>

          <button
            onClick={() => navigate("/admin/create-admin")}
            className="btn btn-add"
            
          >
            Add Admin 
          </button>
        </div>

        <input
          type="text"
          placeholder="Search student..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "8px",
            width: "260px",
            border: "1px solid #bbb",
            borderRadius: "6px",
          }}
        />
      </div>

      {/* TABLE */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Sl No</th>
              <th>Student ID</th>
              <th>Name</th>
              <th>Place</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  style={{ textAlign: "center", padding: "15px" }}
                >
                  ❌ No matching results found
                </td>
              </tr>
            ) : (
              filteredStudents.map((item, index) => {
                const sid = getStudentId(item);

                return (
                  <tr key={sid}>
                    <td>{index + 1}</td>
                    <td>{sid}</td>
                    <td>{item.name}</td>
                    <td>{item.place}</td>
                    <td>{item.phone}</td>
                    <td>
                      <button
                        onClick={() => DisplayDetails(sid)}
                        className="btn btn-info"
                      >
                        View
                      </button>

                      <button
                        onClick={() => EditDetails(sid)}
                        className="btn btn-primary"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => RemoveDetails(sid)}
                        className="btn btn-danger"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
