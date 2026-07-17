import apiClient from "./client";
import {
  normalizeIntervention,
  normalizeTechnician,
} from "./normalizers";

/* ============================
   DEMANDES
============================ */

export const getMyRequests = async () => {
  const { data } = await apiClient.get("/client/requests");
  return Array.isArray(data)
    ? data.map(normalizeIntervention)
    : [];
};

export const getRequestById = async (id) => {
  const { data } = await apiClient.get(`/client/requests/${id}`);
  return normalizeIntervention(data);
};

export const createRequest = async (payload) => {
  const { data } = await apiClient.post(
    "/client/requests",
    payload
  );
  return normalizeIntervention(data);
};

/* ============================
   MESSAGES
============================ */

export const getMessages = async (requestId) => {
  const { data } = await apiClient.get(
    `/client/requests/${requestId}/messages`
  );

  return Array.isArray(data) ? data : [];
};

export const sendMessage = async (
  requestId,
  content
) => {
  const { data } = await apiClient.post(
    `/client/requests/${requestId}/messages`,
    {
      content,
    }
  );

  return data;
};

/* ============================
   NOTATION
============================ */

export const rateRequest = async (
  requestId,
  payload
) => {
  const { data } = await apiClient.post(
    `/client/requests/${requestId}/rate`,
    payload
  );

  return normalizeIntervention(data);
};

/* ============================
   TECHNICIENS
============================ */

export const getTechnicians = async () => {
  try {
    const { data } = await apiClient.get(
      "/client/technicians"
    );

    return Array.isArray(data)
      ? data.map(normalizeTechnician)
      : [];
  } catch (error) {
    console.error(
      "Erreur getTechnicians :",
      error
    );

    return [];
  }
};

export const getTechnicianById = async (id) => {
  try {
    const { data } = await apiClient.get(
      `/client/technicians/${id}`
    );

    return data
      ? normalizeTechnician(data)
      : null;
  } catch (error) {
    console.error(
      "Erreur getTechnicianById :",
      error
    );

    return null;
  }
};