// src/components/PrivateRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth, normalizeRole } from "../context/AuthContext";

// Spinner léger pendant les vérifications d'auth
const AuthLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#0a0e27]">
    <div className="w-8 h-8 border-2 border-white/20 border-t-white/80 rounded-full animate-spin" />
  </div>
);

// ─── Route privée (connecté seulement) ───────────────────────────────────
export const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <AuthLoader />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children ?? <Outlet />;
};

// ─── Route publique seulement (redirige si déjà connecté) ────────────────
export const PublicOnlyRoute = ({ children }) => {
  const { isAuthenticated, loading, user } = useAuth();
  if (loading) return <AuthLoader />;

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

  if (loading) return <AuthLoader />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const userRole          = normalizeRole(user?.role);
  const normalizedAllowed = allowedRoles.map(normalizeRole);
  const isAllowed         = normalizedAllowed.length === 0 || normalizedAllowed.includes(userRole);

  console.log("RoleRoute →", { userRole, normalizedAllowed, isAllowed });

  if (!isAllowed) {
    if (userRole === "TECHNICIAN")    return <Navigate to="/technician" replace />;
    if (userRole === "ADMINISTRATOR") return <Navigate to="/admin"      replace />;
    return <Navigate to="/client" replace />;
  }

  // Si children fourni (wrapping direct), on le retourne
  // Sinon on laisse React Router gérer via Outlet
  return children ?? <Outlet />;
};

// Export par défaut pour compatibilité
export default RoleRoute;
