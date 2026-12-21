import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

import DoctorSearch from "../pages/Patient/DoctorSearch";
import DoctorProfile from "../pages/Patient/DoctorProfile";
import PatientDashboard from "../pages/Patient/PatientDashboard";
import ProfileEdit from "../pages/Profile/ProfileEdit";

import DoctorDashboard from "../pages/Doctor/DoctorDashboard";

import AdminDashboard from "../pages/Admin/AdminDashboard";

import Home from "../pages/Home/Home";
import NotFound from "../pages/NotFound";

import ProtectedRoute from "./ProtectedRoute";
import Layout from "../components/Layout/Layout.jsx";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />

        <Route element={<ProtectedRoute allowedRoles={["patient", "doctor", "admin"]} />}>
          <Route path="/doctor/:id" element={<DoctorProfile />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={["patient", "admin"]} />}>
          <Route path="/search" element={<DoctorSearch />} />
          <Route path="/patient/:id" element={<PatientDashboard />} />
          <Route path="/patient-dashboard" element={<PatientDashboard />} />
          <Route path="/profile" element={<ProfileEdit />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={["doctor", "admin"]} />}>
          <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
          <Route path="/doctor-profile-edit" element={<ProfileEdit />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/admin-profile-edit" element={<ProfileEdit />} />
        </Route>
      </Route>

      <Route path="/not-found" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/not-found" replace />} />
    </Routes>
  );
};

export default AppRoutes;
