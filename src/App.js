// App.js (Fixed)

import { Routes, Route } from "react-router-dom";

// ------------------------------------------------------------------
// 1. AUTH PAGES (Imports)
// ------------------------------------------------------------------
import AdminLogin from "./admin/login"; 

import UserLogin from "./user/userlogin"; 
import CreateAdmin from "./admin/createadmin";

// ------------------------------------------------------------------
// 2. ADMIN PAGES (Student Management)
// ------------------------------------------------------------------
import StudentTable from "./admin/studenttable"; 
import CreateStudent from "./admin/createstudent";
import EditStudent from "./admin/editstudent";
import ViewDetails from "./admin/viewdetails";

// ------------------------------------------------------------------
// 3. USER PAGES (The public-facing side)
// ------------------------------------------------------------------
import UserHome from "./user/userhome";
import UserSignup from "./user/usersignup";
import UserStudents from "./user/userstudents";
import UserProfile from "./user/userprofile";


function App() {
  return (
    <Routes>
      {/* ------------------------------------------- */}
      {/* 1. PUBLIC / USER ROUTES */}
      {/* ------------------------------------------- */}
      
      {/* 💡 THE FIX: Set the root path (/) to the UserLogin component */}
      <Route path="/" element={<UserLogin />} /> 

      {/* Other User Routes */}
      <Route path="/home" element={<UserHome />} /> 
      <Route path="/userlogin" element={<UserLogin />} /> 
      <Route path="/usersignup" element={<UserSignup />} /> 
      <Route path="/user/login" element={<UserLogin />} />
      <Route path="/user/students" element={<UserStudents />} />
      <Route path="/user/profile" element={<UserProfile />} />


    
      
      {/* ------------------------------------------- */}
      {/* 2. ADMIN ROUTES */}
      {/* ------------------------------------------- */}
      <Route path="/admin/login" element={<AdminLogin />} /> 

      {/* Admin Student Routes */}
      <Route path="/admin/students" element={<StudentTable />} />
      <Route path="/admin/students/create" element={<CreateStudent />} />
      <Route path="/admin/students/edit/:studentid" element={<EditStudent />} />
      <Route path="/admin/students/details/:studentid" element={<ViewDetails />} />
      <Route path="/admin/create-admin" element={<CreateAdmin />} />

      
    </Routes>
  );
}

export default App;