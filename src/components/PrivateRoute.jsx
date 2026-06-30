// src/components/PrivateRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth, normalizeRole } from "../context/AuthContext";

// ─── Route privée (connecté seulement) ───────────────────────────────────
export const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children ?? <Outlet />;
};

// ─── Route publique seulement (redirige si déjà connecté) ────────────────
export const PublicOnlyRoute = ({ children }) => {
  const { isAuthenticated, loading, user } = useAuth();
  if (loading) return null;

  if (isAuthenticated) {
    // Redirige vers le bon espace selon le rôle
    const role = normalizeRole(user?.role);
    if (role === "TECHNICIAN")    return <Navigate to="/technician" replace />;
    if (role === "ADMINISTRATOR") return <Navigate to="/admin"      replace />;
    return <Navigate to="/client" replace />;
  }

  return children;
};

// ─── Route protégée par rôle ──────────────────────────────────────────────
export const RoleRoute = ({ allowedRoles = [], children }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  // ✅ Normalise le rôle de l'utilisateur ET les rôles autorisés
  const userRole             = normalizeRole(user?.role);
  const normalizedAllowed    = allowedRoles.map(normalizeRole);
  const isAllowed            = normalizedAllowed.length === 0 || normalizedAllowed.includes(userRole);

  console.log("RoleRoute →", { userRole, normalizedAllowed, isAllowed });

  if (!isAllowed) {
    // Redirige vers le bon dashboard plutôt que /unauthorized
    if (userRole === "TECHNICIAN")    return <Navigate to="/technician" replace />;
    if (userRole === "ADMINISTRATOR") return <Navigate to="/admin"      replace />;
    return <Navigate to="/client" replace />;
  }

  return children ?? <Outlet />;
};

// Export par défaut pour compatibilité
export default RoleRoute;
