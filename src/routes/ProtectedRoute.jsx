import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { normalizeRole } from "../api/normalizers";

const ProtectedRoute = ({ allowedRoles = [] }) => {
  const { isAuthenticated, user, loading } = useAuth();

  console.log("ProtectedRoute →", {
    isAuthenticated,
    user,
    loading,
    allowedRoles,
    userRole: normalizeRole(user?.role),
    normalizedAllowed: allowedRoles.map(normalizeRole),
  });

  if (loading) return null;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const userRole = normalizeRole(user?.role);
  const normalizedAllowedRoles = allowedRoles.map(normalizeRole);

  const isAllowed =
    normalizedAllowedRoles.length === 0 ||
    normalizedAllowedRoles.includes(userRole);

  console.log("isAllowed →", isAllowed, "| userRole →", userRole, "| allowed →", normalizedAllowedRoles);

  if (!isAllowed) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;