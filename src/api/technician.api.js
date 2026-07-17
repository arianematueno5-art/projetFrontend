// src/api/technician.api.js
// Utilise fetch natif + cookies httpOnly (même pattern que AuthContext)

// Use Vite proxy (`/api`) so requests go to the backend configured in dev server
const BASE = "/api";

const apiFetch = async (url, options = {}) => {
  const res = await fetch(`${BASE}${url}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || data.message || "Erreur serveur");
  return data;
};

// ── Détail d'une intervention ──
export const getInterventionById = (id) =>
  apiFetch(`/technician/interventions/${id}`);

// ── Dashboard stats + profil technicien ──
export const getDashboard = () =>
  apiFetch("/technician/dashboard");

// ── Interventions assignées au technicien connecté ──
export const getMyInterventions = () =>
  apiFetch("/technician/interventions");

// Alias compatible avec l'ancienne API du frontend
export const getTechnicianRequests = () =>
  apiFetch("/technician/interventions");

// ── Changer le statut d'une intervention ──
export const changeInterventionStatus = (id, status) =>
  apiFetch(`/technician/interventions/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });

// ── Demandes clients PENDING sans technicien assigné ──
export const getPendingRequests = () =>
  apiFetch("/technician/requests/pending");

// ── Accepter une demande (s'auto-assigner) ──
export const acceptRequest = (requestId) =>
  apiFetch(`/technician/requests/${requestId}/accept`, { method: "POST" });

// ── Candidatures du technicien ──
export const getMyApplications = () =>
  apiFetch("/technician/applications");

// ── Mettre à jour le profil ──
export const updateProfile = (data) =>
  apiFetch("/technician/profile", {
    method: "PATCH",
    body: JSON.stringify(data),
  });

// --- Messagerie ---
export const getMessages = (requestId) =>
  apiFetch(`/technician/requests/${requestId}/messages`);

export const sendMessage = (requestId, content) =>
  apiFetch(`/technician/requests/${requestId}/messages`, {
    method: "POST",
    body: JSON.stringify({ content }),
  });
