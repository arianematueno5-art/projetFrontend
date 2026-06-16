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
