// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";

export const AuthContext = createContext(null);
// Utilise le proxy Vite en dev — le cookie httpOnly est transmis automatiquement
const BASE = "";

// ─── Normalise n'importe quel format de rôle vers MAJUSCULES ───────────────
// Gère : "technician", "TECHNICIAN", "Technician", "PARTICULIER", etc.
export function normalizeRole(role) {
  if (!role) return null;
  const r = String(role).toUpperCase().trim();
  // Alias possibles selon votre backend
  if (r === "CLIENT" || r === "USER") return "PARTICULIER";
  return r; // PARTICULIER | TECHNICIAN | ADMINISTRATOR
}

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    tryRefresh();
  }, []);

  const tryRefresh = async () => {
    try {
      const res = await fetch(`${BASE}/auth/refresh`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });
      if (res.ok) {
        const data = await res.json();
        // ✅ On normalise le rôle dès la réception
        const normalized = {
          ...data.user,
          role: normalizeRole(data.user?.role),
        };
        setUser(normalized);
      } else {
        clearSession();
      }
    } catch {
      clearSession();
    } finally {
      setLoading(false);
    }
  };

  const clearSession = () => {
    setUser(null);
  };

  const register = async ({
    email, password, confirmPassword,
    firstName, lastName, phoneNumber,
    role, address, specialty, hourlyRate,
  }) => {
    try {
      const res = await fetch(`${BASE}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email, password, confirmPassword,
          firstName, lastName, phoneNumber,
          role,
          address, specialty, hourlyRate,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        // Affiche le premier message de validation détaillé si disponible
        const detail = data.details?.[0]?.message;
        return {
          success: false,
          error: detail || data.error || "Une erreur est survenue.",
        };
      }
      return { success: true };
    } catch {
      return { success: false, error: "Impossible de joindre le serveur." };
    }
  };

  // ✅ CORRECTION PRINCIPALE : on normalise le rôle retourné par le serveur
  const login = async (email, password) => {
    try {
      const res = await fetch(`${BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        return {
          success: false,
          error:
            data.error ||
            (data.details || []).map((d) => d.message || d.msg).join(", "),
        };
      }

      // ✅ Normalise le rôle (peu importe la casse renvoyée par le backend)
      const normalized = {
        ...data.user,
        role: normalizeRole(data.user?.role),
      };

      console.log("✅ Login réussi — rôle normalisé :", normalized.role);
      setUser(normalized);
      return { success: true, user: normalized };

    } catch {
      return { success: false, error: "Impossible de joindre le serveur." };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await fetch(`${BASE}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (err) {
      console.error("Logout error", err);
    }
    clearSession();
  };

  const authFetch = async (url, options = {}) => {
    const fullUrl = url.startsWith("http") ? url : `${BASE}${url}`;
    return fetch(fullUrl, {
      ...options,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
        loading,
        authFetch,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
