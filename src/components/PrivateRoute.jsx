import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/** Redirects to /login if user is not authenticated */
export function PrivateRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        justifyContent: "center", background: "var(--gray-50)",
        flexDirection: "column", gap: 16,
      }}>
        <div style={{
          width: 44, height: 44,
          border: "3px solid var(--blue-100)",
          borderTop: "3px solid var(--blue-600)",
          borderRadius: "50%",
          animation: "spin .7s linear infinite",
        }} />
        <p style={{ fontSize: 14, color: "var(--gray-400)" }}>Vérification de la session...</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
}

/** Redirects to /dashboard if already authenticated (for login/signup pages) */
export function PublicOnlyRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  return !user ? children : <Navigate to="/dashboard" replace />;
}
