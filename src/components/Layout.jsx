import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { key: "dashboard", icon: "", label: "Accueil" },
  { key: "search", icon: "", label: "Trouver un technicien" },
  { key: "interventions", icon: "", label: "Mes interventions" },
  { key: "profile", icon: "", label: "Mon profil" },
];

export default function Layout({ children, activePage }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0B0E1A", fontFamily: "'Sora', sans-serif", color: "#F0EEF8" }}>
      <link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet" />

      {/* Sidebar */}
      <aside style={{ width: "260px", flexShrink: 0, background: "#121525", borderRight: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", padding: "1.5rem 1rem", position: "sticky", top: 0, height: "100vh", overflowY: "auto" }}>
        <div style={{ fontSize: "1.3rem", fontWeight: 800, letterSpacing: "-0.5px", marginBottom: "2.5rem", paddingLeft: "0.5rem" }}>
          <span style={{ color: "#7C6FFF" }}>Tech</span>Connect
        </div>

        <nav style={{ flex: 1 }}>
          {navItems.map(item => (
            <button key={item.key} onClick={() => navigate("/" + item.key)}
              style={{ display: "flex", alignItems: "center", gap: "0.75rem", width: "100%", padding: "0.75rem 0.9rem", border: "none", borderRadius: "12px", cursor: "pointer", textAlign: "left", marginBottom: "0.25rem", transition: "all 0.2s", fontFamily: "'Sora', sans-serif", fontWeight: activePage === item.key ? 600 : 400, fontSize: "0.9rem", background: activePage === item.key ? "rgba(124,111,255,0.15)" : "transparent", color: activePage === item.key ? "#A89FFF" : "#7A7898" }}>
              <span style={{ fontSize: "1.1rem" }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* User card */}
        <div style={{ background: "#1A1D2E", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "14px", padding: "1rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "linear-gradient(135deg, #7C6FFF, #A89FFF)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "0.85rem" }}>
              {user?.firstName?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || "U"}
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: "0.85rem" }}>{user?.firstName || "Utilisateur"}</div>
              <div style={{ fontSize: "0.72rem", color: "#5A5780" }}>{user?.role === "TECHNICIAN" ? "Technicien" : "Particulier"}</div>
            </div>
          </div>
          <button onClick={logout} style={{ width: "100%", background: "transparent", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "0.5rem", color: "#5A5780", fontSize: "0.8rem", cursor: "pointer", fontFamily: "'Sora', sans-serif", fontWeight: 500 }}>
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, overflowY: "auto" }}>
        {children}
      </main>
    </div>
  );
}
