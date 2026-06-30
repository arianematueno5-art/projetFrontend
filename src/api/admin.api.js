// src/api/admin.api.js
import apiClient from './client';
import { normalizeIntervention, normalizeTechnician } from './normalizers';

// --- Techniciens ---
export const getTechnicians = async () => {
  const { data } = await apiClient.get('/admin/technicians');
  return data.map(normalizeTechnician);
};

export const createTechnician = async (payload) => {
  const { data } = await apiClient.post('/admin/technicians', payload);
  return normalizeTechnician(data.technician ? { ...data.technician, user: data } : data);
};

export const deleteTechnician = async (id) => {
  await apiClient.delete(`/admin/technicians/${id}`);
};

// --- Interventions ---
export const getAllInterventions = async () => {
  const { data } = await apiClient.get('/admin/interventions');
  return data.map(normalizeIntervention);
};

export const createIntervention = async (payload) => {
  const { data } = await apiClient.post('/admin/interventions', payload);
  return normalizeIntervention(data);
};

export const assignIntervention = async (interventionId, technicianId) => {
  const { data } = await apiClient.patch(
    `/admin/interventions/${interventionId}/assign`,
    { technicianId }
  );
  return normalizeIntervention(data);
};

export const deleteIntervention = async (id) => {
  await apiClient.delete(`/admin/interventions/${id}`);
};
