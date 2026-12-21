import { useEffect } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const ProtectedRoute = ({ allowedRoles }) => {
  const { isAuthenticated, userRole, loading, refreshUser } = useAuth();
  const { pathname } = useLocation();

  /* مع كل صفحة محمية: لو الأدمن حظر الحساب يتعمله خروج */
  useEffect(() => {
    refreshUser();
  }, [pathname, refreshUser]);

  if (loading) return null; // عشان الـ refresh مايرميش المستخدم على /login

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/not-found" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
