import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { PrivateRoute, PublicOnlyRoute, RoleRoute } from "./components/PrivateRoute";

// Layouts
import MainLayout       from "./layouts/MainLayout";
import ClientLayout     from "./components/Layout/ClientLayout";
import TechnicianLayout from "./components/Layout/TechnicianLayout";
import AdminLayout      from "./components/Layout/AdminLayout";

// Pages publiques
import LandingPage  from "./pages/LandingPage";
import LoginPage    from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ServicesPage from "./pages/ServicesPage";
import AboutPage    from "./pages/AboutPage";
import ContactPage  from "./pages/ContactPage";

// Pages client
import ClientDashboard        from "./pages/client/ClientDashboard";
import NewRequestPage         from "./pages/client/NewRequestPage";
import RequestDetailPage      from "./pages/client/RequestDetailPage";
import TechnicianProfilesPage from "./pages/client/TechnicianProfilesPage";
import ContactTechnicianPage  from "./pages/client/ContactTechnicianPage";
import ClientHistoryPage      from "./pages/client/HistoryPage";
import ClientMessagesPage     from "./pages/client/ClientMessagesPage";

// Pages technicien
import TechnicianDashboard    from "./pages/technician/TechnicianDashboard";
import AvailableRequests      from "./pages/technician/AvailableRequests";
import InterventionsPage      from "./pages/technician/InterventionsPage";
import InterventionDetailPage from "./pages/technician/InterventionDetailPge";
import TechnicianMessages     from "./pages/technician/MessagesPage";
import ProfilePage            from "./pages/technician/ProfilePage";

// Pages admin
import AdminOverview      from "./pages/admin/AdminOverview";
import TechniciansPage    from "./pages/admin/TechniciansPage";
import AdminInterventions from "./pages/admin/InterventionsPage";

function DashboardRedirect() {
  const { user } = useAuth();
  if (user?.role === "ADMINISTRATOR") return <Navigate to="/admin"      replace />;
  if (user?.role === "TECHNICIAN")    return <Navigate to="/technician" replace />;
  return <Navigate to="/client" replace />;
}

export default function App() {
  return (
    <Routes>

      {/* ── PUBLIC ── */}
      <Route element={<MainLayout />}>
        <Route path="/"         element={<LandingPage />}  />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/about"    element={<AboutPage />}    />
        <Route path="/contact"  element={<ContactPage />}  />
      </Route>

      {/* ── AUTH ── */}
      <Route path="/login"    element={<PublicOnlyRoute><LoginPage /></PublicOnlyRoute>}    />
      <Route path="/Auth"     element={<PublicOnlyRoute><LoginPage /></PublicOnlyRoute>}    />
      <Route path="/register" element={<PublicOnlyRoute><RegisterPage /></PublicOnlyRoute>} />

      {/* ── REDIRECT ── */}
      <Route path="/dashboard" element={<PrivateRoute><DashboardRedirect /></PrivateRoute>} />

      {/* ── CLIENT ── */}
      <Route element={<RoleRoute allowedRoles={["PARTICULIER"]} />}>
        <Route element={<ClientLayout />}>
          <Route path="/client"              element={<ClientDashboard />}        />
          <Route path="/client/new"          element={<NewRequestPage />}         />
          <Route path="/client/history"      element={<ClientHistoryPage />}      />
          <Route path="/client/messages"     element={<ClientMessagesPage />}     />
          <Route path="/client/requests/:id" element={<RequestDetailPage />}      />
          <Route path="/client/profile"      element={<TechnicianProfilesPage />} />
          <Route path="/client/contact"      element={<ContactTechnicianPage />}  />
        </Route>
      </Route>

      {/* ── TECHNICIEN ── */}
      <Route element={<RoleRoute allowedRoles={["TECHNICIAN"]} />}>
        <Route element={<TechnicianLayout />}>
          <Route path="/technician"                   element={<TechnicianDashboard />}    />
          <Route path="/technician/requests"          element={<AvailableRequests />}      />
          <Route path="/technician/interventions"     element={<InterventionsPage />}      />
          <Route path="/technician/interventions/:id" element={<InterventionDetailPage />} />
          <Route path="/technician/messages"          element={<TechnicianMessages />}     />
          <Route path="/technician/profile"           element={<ProfilePage />}            />
        </Route>
      </Route>

      {/* ── ADMIN ── */}
      <Route element={<RoleRoute allowedRoles={["ADMINISTRATOR"]} />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin"               element={<AdminOverview />}      />
          <Route path="/admin/technicians"   element={<TechniciansPage />}    />
          <Route path="/admin/interventions" element={<AdminInterventions />} />
        </Route>
      </Route>

      {/* ── 404 ── */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}
