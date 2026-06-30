// src/router/AppRouter.jsx
// ─────────────────────────────────────────────────────────────────────────
// Copiez ce fichier dans votre projet et adaptez les imports selon votre
// structure de dossiers.
// ─────────────────────────────────────────────────────────────────────────

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Pages publiques
import LoginPage from "../pages/LoginPage";

// Pages client
import ClientDashboard  from "../pages/client/ClientDashboard";
import NewRequestPage   from "../pages/client/NewRequestPage";
import RequestDetailPage from "../pages/client/RequestDetailPage";

// Pages technicien
import TechnicianDashboard from "../pages/technician/TechnicianDashboard";

// Pages admin (à créer)
// import AdminDashboard from "../pages/admin/AdminDashboard";

// ─────────────────────────────────────────────
// Guard : redirige vers /login si non connecté
// ─────────────────────────────────────────────
const PrivateRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  // Si des rôles sont spécifiés, on vérifie
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    // Redirige vers le bon dashboard selon le rôle réel
    if (user?.role === "TECHNICIAN")    return <Navigate to="/technician" replace />;
    if (user?.role === "ADMINISTRATOR") return <Navigate to="/admin"      replace />;
    return <Navigate to="/client" replace />;
  }

  return children;
};

// ─────────────────────────────────────────────
// Redirection intelligente depuis "/"
// ─────────────────────────────────────────────
const RootRedirect = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (user?.role === "TECHNICIAN")    return <Navigate to="/technician" replace />;
  if (user?.role === "ADMINISTRATOR") return <Navigate to="/admin"      replace />;
  return <Navigate to="/client" replace />;
};

// ─────────────────────────────────────────────
// Routeur principal
// ─────────────────────────────────────────────
const AppRouter = () => (
  <BrowserRouter>
    <Routes>

      {/* Racine → redirection intelligente */}
      <Route path="/"         element={<RootRedirect />} />
      <Route path="/dashboard" element={<RootRedirect />} />

      {/* Page de login (publique) */}
      <Route path="/login" element={<LoginPage />} />

      {/* ── Routes CLIENT ── */}
      <Route
        path="/client"
        element={
          <PrivateRoute allowedRoles={["PARTICULIER"]}>
            <ClientDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/client/new"
        element={
          <PrivateRoute allowedRoles={["PARTICULIER"]}>
            <NewRequestPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/client/requests/:id"
        element={
          <PrivateRoute allowedRoles={["PARTICULIER"]}>
            <RequestDetailPage />
          </PrivateRoute>
        }
      />

      {/* ── Routes TECHNICIEN ── */}
      <Route
        path="/technician"
        element={
          <PrivateRoute allowedRoles={["TECHNICIAN"]}>
            <TechnicianDashboard />
          </PrivateRoute>
        }
      />

      {/* ── Routes ADMIN (à décommenter quand prêt) ── */}
      {/*
      <Route
        path="/admin"
        element={
          <PrivateRoute allowedRoles={["ADMINISTRATOR"]}>
            <AdminDashboard />
          </PrivateRoute>
        }
      />
      */}

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  </BrowserRouter>
);

export default AppRouter;
