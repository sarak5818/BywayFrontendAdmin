import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/admin/Login";
import Dashboard from "./pages/admin/Dashboard";
import Courses from "./pages/admin/Courses";
import Instructors from "./pages/admin/Instructors";
import AdminLayout from "./Layout/AdminLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <AdminLayout>
              <Dashboard />
            </AdminLayout>
          }
        />

        <Route
          path="/instructors"
          element={
            <AdminLayout>
              <Instructors />
            </AdminLayout>
          }
        />

        <Route
          path="/courses"
          element={
            <AdminLayout>
              <Courses />
            </AdminLayout>
          }
        />

        <Route path="*" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;