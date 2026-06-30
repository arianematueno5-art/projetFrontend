// src/api/auth.api.js
import apiClient from './client';

export const loginApi = async (email, password) => {
  const { data } = await apiClient.post('/auth/login', { email, password });
  return data;
};

export const registerApi = async (payload) => {
  const { data } = await apiClient.post('/auth/register', payload);
  return data;
};