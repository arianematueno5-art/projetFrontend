import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);
const BASE = "http://localhost:3001";

function decodeJWT(token) {
  try {
    const payload = token.split(".")[1];
    return JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
  } catch { return null; }
}

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null);
  const [token,   setToken]   = useState(() => localStorage.getItem("accessToken"));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("accessToken");
    if (saved) {
      const decoded = decodeJWT(saved);
      if (decoded && decoded.exp * 1000 > Date.now()) {
        setToken(saved);
        setUser(decoded);
      } else {
        tryRefresh();
        return;
      }
    }
    setLoading(false);
  }, []);

  const tryRefresh = async () => {
    try {
      const res = await fetch(`${BASE}/auth/refresh`, {
        method: "POST",
        credentials: "include", // le refreshToken est dans le cookie
        headers: { "Content-Type": "application/json" },
      });
      if (res.ok) {
        const data = await res.json();
        // login retourne user dans le body, token dans le cookie
        setUser(data.user);
        // récupère le nouveau accessToken depuis le cookie si dispo
        const newToken = data.accessToken;
        if (newToken) {
          localStorage.setItem("accessToken", newToken);
          setToken(newToken);
        }
      } else {
        clearSession();
      }
    } catch { clearSession(); }
    finally { setLoading(false); }
  };

  const clearSession = () => {
    localStorage.removeItem("accessToken");
    setToken(null);
    setUser(null);
  };

  // ─── REGISTER ────────────────────────────────────────────────
  // Champs attendus par Zod : email, password, confirmPassword, firstName, lastName
  const register = async ({ email, password, confirmPassword, firstName, lastName }) => {
    try {
      const res = await fetch(`${BASE}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password, confirmPassword, firstName, lastName }),
      });

      const data = await res.json();

      if (!res.ok) {
        // Format Zod via formatValidationError → { error: "validation error", details: [...] }
        if (data.details && Array.isArray(data.details)) {
          return { success: false, error: data.details.map(d => d.message || d.msg).join(" · ") };
        }
        return { success: false, error: data.error || `Erreur ${res.status}` };
      }

      return { success: true };
    } catch {
      return { success: false, error: "Impossible de joindre le serveur. Vérifiez que le backend tourne sur le port 3001." };
    }
  };

  // ─── LOGIN ───────────────────────────────────────────────────
  // Le backend met les tokens dans des cookies (setAuthCookies)
  // et retourne { message, user } dans le body
  const login = async (email, password) => {
    try {
      const res = await fetch(`${BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // OBLIGATOIRE pour recevoir les cookies
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.details && Array.isArray(data.details)) {
          return { success: false, error: data.details.map(d => d.message || d.msg).join(" · ") };
        }
        // Codes d'erreur spécifiques du backend
        if (data.code === "COMPTE_NON_VERIFIE")      return { success: false, error: "Compte non vérifié. Consultez votre email pour activer votre compte.", needActivation: true };
        if (data.code === "UTILISATEUR_NON_TROUVE")   return { success: false, error: "Aucun compte trouvé avec cet email." };
        if (data.code === "MDP_INCORRECT")            return { success: false, error: "Mot de passe incorrect." };
        return { success: false, error: data.error || `Erreur ${res.status}` };
      }

      // Le user est dans le body, les tokens dans les cookies
      setUser(data.user);
      return { success: true };
    } catch {
      return { success: false, error: "Impossible de joindre le serveur. Vérifiez que le backend tourne sur le port 3001." };
    }
  };

  const logout = () => clearSession();

  const authFetch = (url, options = {}) => {
    const fullUrl = url.startsWith("http") ? url : `${BASE}${url}`;
    return fetch(fullUrl, {
      ...options,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, loading, authFetch }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
