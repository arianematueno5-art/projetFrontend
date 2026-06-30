import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ServicesPage from "./pages/ServicesPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";

// Client Pages
import ClientLayout from "./components/Layout/ClientLayout";
import ClientDashboard from "./pages/client/ClientDashboard";
import NewRequestPage from "./pages/client/NewRequestPage";
import RequestDetailPage from "./pages/client/RequestDetailPage";

// Technician Pages
import TechnicianLayout from "./components/Layout/TechnicianLayout";
import TechnicianDashboard from "./pages/technician/TechnicianDashboard";

// Admin Pages
import AdminLayout from "./components/Layout/AdminLayout";
import AdminOverview from "./pages/admin/AdminOverview";
import TechniciansPage from "./pages/admin/TechniciansPage";
import InterventionsPage from "./pages/admin/InterventionsPage";

import { PrivateRoute, PublicOnlyRoute, RoleRoute } from "./components/PrivateRoute";
import { useAuth } from "./context/AuthContext";

function DashboardRedirect() {
  const { user } = useAuth();
  if (user?.role === "ADMINISTRATOR") {
    return <Navigate to="/admin" replace />;
  }
  if (user?.role === "TECHNICIAN") {
    return <Navigate to="/technician" replace />;
  }
  return <Navigate to="/client" replace />;
}

function App() {
  return (
    <Routes>
      {/* Pages publiques avec navbar */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>

      {/* Pages auth — redirige vers /dashboard si déjà connecté */}
      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <LoginPage />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/Auth"
        element={
          <PublicOnlyRoute>
            <LoginPage />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicOnlyRoute>
            <RegisterPage />
          </PublicOnlyRoute>
        }
      />

      {/* Redirection du dashboard générique */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <DashboardRedirect />
          </PrivateRoute>
        }
      />

      {/* ================= CLIENT ================= */}
      <Route
        element={
          <RoleRoute allowedRoles={["PARTICULIER"]}>
            <ClientLayout />
          </RoleRoute>
        }
      >
        <Route path="/client" element={<ClientDashboard />} />
        <Route path="/client/new" element={<NewRequestPage />} />
        <Route path="/client/history" element={<ClientDashboard />} />
        <Route path="/client/requests/:id" element={<RequestDetailPage />} />
      </Route>

      {/* ================= TECHNICIAN ================= */}
      <Route
        element={
          <RoleRoute allowedRoles={["TECHNICIAN"]}>
            <TechnicianLayout />
          </RoleRoute>
        }
      >
        <Route path="/technician" element={<TechnicianDashboard />} />
      </Route>

      {/* ================= ADMIN ================= */}
      <Route
        element={
          <RoleRoute allowedRoles={["ADMINISTRATOR"]}>
            <AdminLayout />
          </RoleRoute>
        }
      >
        <Route path="/admin" element={<AdminOverview />} />
        <Route path="/admin/technicians" element={<TechniciansPage />} />
        <Route path="/admin/interventions" element={<InterventionsPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;