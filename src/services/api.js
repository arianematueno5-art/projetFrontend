// ─── Base config ─────────────────────────────────────────────────────────────
// Empty string = use Vite proxy in dev; swap for full URL in production
const BASE_URL = "";

// ─── Token helpers ────────────────────────────────────────────────────────────
export const getAccessToken = () => localStorage.getItem("accessToken");
export const setTokens = (access, refresh) => {
  localStorage.setItem("accessToken", access);
  if (refresh) localStorage.setItem("refreshToken", refresh);
};
export const clearTokens = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
};

// ─── Core fetch wrapper ───────────────────────────────────────────────────────
async function request(method, path, body, auth = false) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = getAccessToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    credentials: "include",
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw { status: res.status, message: data.message || data.error || "Une erreur est survenue" };
  }
  return data;
}

// ─── Auth endpoints ───────────────────────────────────────────────────────────
export const authApi = {
  register: (payload) => request("POST", "/api/auth/register", payload),
  login: (payload) => request("POST", "/api/auth/login", payload),
  logout: () => request("POST", "/api/auth/logout", null, true),
  me: () => request("GET", "/api/auth/me", null, true),
  refresh: () => request("POST", "/api/auth/refresh"),
  resendActivation: (payload) => request("POST", "/api/auth/resend-activation", payload),
};

// ─── Users endpoints ──────────────────────────────────────────────────────────
export const usersApi = {
  getAll: () => request("GET", "/api/users", null, true),
  createUser: (payload) => request("POST", "/api/users/create-user", payload, true),
  update: (id, payload) => request("PUT", `/api/users/${id}`, payload, true),
  delete: (id) => request("DELETE", `/api/users/${id}`, null, true),
};

// ─── Technician endpoints ─────────────────────────────────────────────────────
export const technicianApi = {
  getDashboard: () => request("GET", "/api/technician/dashboard", null, true),
  getInterventions: () => request("GET", "/api/technician/interventions", null, true),
  getApplications: () => request("GET", "/api/technician/applications", null, true),
  getReviews: () => request("GET", "/api/technician/reviews", null, true),
  updateProfile: (payload) => request("PATCH", "/api/technician/profile", payload, true),
};

export const api = {
  get: async (path, auth = false) => ({ data: await request("GET", path, null, auth) }),
  post: async (path, body, auth = false) => ({ data: await request("POST", path, body, auth) }),
  put: async (path, body, auth = false) => ({ data: await request("PUT", path, body, auth) }),
  patch: async (path, body, auth = false) => ({ data: await request("PATCH", path, body, auth) }),
  delete: async (path, auth = false) => ({ data: await request("DELETE", path, null, auth) }),
};

// ─── Admin endpoints ──────────────────────────────────────────────────────────
export const adminApi = {
  getDashboard: () => request("GET", "/api/admin/dashboard", null, true),
  getUsers: () => request("GET", "/api/admin/users", null, true),
  changeUserRole: (id, role) => request("PATCH", `/api/admin/users/${id}/role`, { role }, true),
  deleteUser: (id) => request("DELETE", `/api/admin/users/${id}`, null, true),
  getTechnicians: () => request("GET", "/api/admin/technicians", null, true),
  changeTechnicianStatus: (id, status) => request("PATCH", `/api/admin/technicians/${id}/status`, { status }, true),
  getInterventions: () => request("GET", "/api/admin/interventions", null, true),
};
