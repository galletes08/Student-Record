import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom"

const API_URL = "http://localhost:3001";

export default function ViewDetails() {
  const { studentid } = useParams();
  const [studentData, setStudentData] = useState({});

  useEffect(() => {
    if (!studentid) return;
    fetch(`${API_URL}/api/students/${studentid}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP status: ${res.status}`);
        return res.json();
      })
      .then((data) => setStudentData(data))
      .catch((err) => console.log(err.message));
  }, [studentid]);

  return (
    <div className="container">
      <h1>Student Details</h1>
      {/* Renders details only if studentData is truthy (not null, undefined, or empty object in practice) */}
      {studentData && <div className="details">
        <p><strong>ID: </strong>{studentData.student_id || studentData.internal_id || studentData.id}</p>
        <p><strong>Name: </strong>{studentData.name}</p>
        <p><strong>Place: </strong>{studentData.place}</p>
        <p><strong>Phone: </strong>{studentData.phone}</p>
      </div>}
      
      {/* 'class' attribute changed to 'className' for JSX compliance */}
      <Link to="/admin/students" className="btn btn-back">Back</Link>
    </div>
  )
}