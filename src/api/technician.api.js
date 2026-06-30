// src/api/technician.api.js
// ─────────────────────────────────────────────────────────────────────────
// Adaptez les URLs selon votre backend (NestJS, Express, etc.)
// ─────────────────────────────────────────────────────────────────────────

import axios from "./axios"; // votre instance axios configurée avec baseURL + token

// ── Interventions assignées au technicien connecté ──
export const getMyInterventions = () =>
  axios.get("/technician/interventions").then(r => r.data);

// ── Changer le statut d'une intervention ──
export const changeInterventionStatus = (id, status) =>
  axios.patch(`/technician/interventions/${id}/status`, { status }).then(r => r.data);

// ── Demandes clients en attente (sans technicien assigné) ──
// C'est le cœur du flux : le technicien voit TOUTES les demandes non assignées
export const getPendingRequests = () =>
  axios.get("/technician/requests/pending").then(r => r.data);

// ── Accepter une demande (s'auto-assigner) ──
export const acceptRequest = (requestId) =>
  axios.post(`/technician/requests/${requestId}/accept`).then(r => r.data);

// ── Envoyer un message dans une intervention ──
export const sendTechnicianMessage = (interventionId, content) =>
  axios.post(`/technician/interventions/${interventionId}/messages`, { content }).then(r => r.data);

// ── Récupérer les messages d'une intervention ──
export const getTechnicianMessages = (interventionId) =>
  axios.get(`/technician/interventions/${interventionId}/messages`).then(r => r.data);
