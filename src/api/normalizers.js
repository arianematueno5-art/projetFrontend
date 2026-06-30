
export const normalizeRole = (role) => {
  const map = {
    admin:         "ADMINISTRATOR",
    ADMIN:         "ADMINISTRATOR",
    ADMINISTRATOR: "ADMINISTRATOR",
    tech:          "TECHNICIAN",
    TECH:          "TECHNICIAN",
    TECHNICIAN:    "TECHNICIAN",
    client:        "PARTICULIER",
    CLIENT:        "PARTICULIER",
    PARTICULIER:   "PARTICULIER",
    PARTICIPANT:   "PARTICULIER",
  };
  return map[role] || role;
};

// ── Route par rôle ────────────────────────────────────────────────────────
const roleHome = {
  ADMINISTRATOR: "/admin",
  TECHNICIAN:    "/technician",
  PARTICULIER:   "/client",
};

export const getHomeForRole = (role) =>
  roleHome[normalizeRole(role)] || "/dashboard";

// ── Utilitaires ───────────────────────────────────────────────────────────
export const fullName = (user) =>
  [user?.firstName, user?.lastName].filter(Boolean).join(" ") || user?.email || "";

export const normalizeStatus = (status) => String(status || "").toLowerCase();
export const denormalizeStatus = (status) => String(status || "").toUpperCase();

const splitDescription = (description = "") => {
  const [first, ...rest] = String(description).split(/\n\n/);
  return {
    title: rest.length ? first : first.slice(0, 70) || "Demande",
    description: rest.length ? rest.join("\n\n") : description,
  };
};

export const normalizeTechnician = (technician) => {
  if (!technician) return null;
  const user = technician.user || technician;
  return {
    ...technician,
    name: fullName(user),
    email: user.email,
    phone: user.phoneNumber,
    speciality: technician.address,
  };
};

export const normalizeIntervention = (intervention) => {
  const text = splitDescription(intervention.description);
  return {
    ...intervention,
    ...text,
    status: normalizeStatus(intervention.status),
    category: intervention.category?.description || intervention.category || "General",
    createdAt: intervention.date || intervention.createdAt,
    scheduledAt: intervention.scheduledAt || intervention.date,
    priority: intervention.priority || "medium",
    technician: normalizeTechnician(intervention.technician),
  };
};

export const normalizeUser = (user) => ({
  ...user,
  name: fullName(user),
});