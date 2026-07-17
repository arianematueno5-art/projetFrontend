// src/api/client.js
// Utilise le proxy Vite (/api → http://localhost:3001/api)
// + cookies httpOnly (withCredentials: true) — identique à AuthContext et technician.api.js
import axios from 'axios';

const apiClient = axios.create({
  baseURL: '/api',          // proxy Vite, pas d'URL absolue
  withCredentials: true,    // transmet les cookies httpOnly
  headers: {
    'Content-Type': 'application/json',
  },
});

// Pas besoin d'injecter un Bearer token :
// le cookie accessToken est envoyé automatiquement par le navigateur.

// Intercepteur : gère les erreurs 401 (session expirée)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiClient;
