// src/api/client.api.js
import apiClient from './client';
import { normalizeIntervention } from './normalizers';

// --- Demandes ---
export const getMyRequests = async () => {
  const { data } = await apiClient.get('/client/requests');
  return data.map(normalizeIntervention);
};

export const getRequestById = async (id) => {
  const { data } = await apiClient.get(`/client/requests/${id}`);
  return normalizeIntervention(data);
};

export const createRequest = async (payload) => {
  const { data } = await apiClient.post('/client/requests', payload);
  return normalizeIntervention(data);
};

// --- Messagerie ---
export const getMessages = async (requestId) => {
  const { data } = await apiClient.get(`/client/requests/${requestId}/messages`);
  return data;
};

export const sendMessage = async (requestId, content) => {
  const { data } = await apiClient.post(
    `/client/requests/${requestId}/messages`,
    { content }
  );
  return data;
};

// --- Notation ---
export const rateRequest = async (requestId, payload) => {
  const { data } = await apiClient.post(
    `/client/requests/${requestId}/rate`,
    payload
  );
  return normalizeIntervention(data);
};
