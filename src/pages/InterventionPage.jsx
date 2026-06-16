import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";

const STATUS_CONFIG = {
  PENDING:     { label: "En attente",  color: "text-amber-500",  bg: "bg-amber-500/10" },
  ACCEPTED:    { label: "Acceptée",    color: "text-blue-500",   bg: "bg-blue-500/10" },
  IN_PROGRESS: { label: "En cours",    color: "text-sky-500",    bg: "bg-sky-500/10" },
  COMPLETED:   { label: "Terminée",    color: "text-emerald-500",bg: "bg-emerald-500/10" },
  CANCELLED:   { label: "Annulée",     color: "text-red-500",    bg: "bg-red-500/10" },
};

export default function InterventionPage({ onNavigate }) {
  const { authFetch, user } = useAuth();

  const [interventions, setInterventions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");
  const [selected, setSelected] = useState(null);
  const [msg, setMsg] = useState("");

  const isTech = user?.role === "TECHNICIAN";

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setLoading(true);
    try {
      const res = await authFetch("/interventions");
      const data = await res.json();
      setInterventions(Array.isArray(data) ? data : data.interventions || []);
    } catch {
      setInterventions([]);
    }
    setLoading(false);
  };

  const updateStatus = async (id, status) => {
    try {
      const res = await authFetch(`/interventions/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });

      if (res.ok) {
        await load();
        setSelected(null);
        setMsg("Mise à jour réussie");
        setTimeout(() => setMsg(""), 2000);
      }
    } catch {}
  };

  const filtered =
    filter === "ALL"
      ? interventions
      : interventions.filter((i) => i.status === filter);

  /* ================= STATS ================= */
  const stats = {
    total: interventions.length,
    pending: interventions.filter(i => i.status === "PENDING").length,
    progress: interventions.filter(i => i.status === "IN_PROGRESS").length,
    done: interventions.filter(i => i.status === "COMPLETED").length,
    cancelled: interventions.filter(i => i.status === "CANCELLED").length,
  };

  return (
    <Layout onNavigate={onNavigate} activePage="interventions">

      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-6 md:p-10">

        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-blue-900">
             Mes interventions enregistrées
          </h1>

          <p className="text-gray-500 mt-2">
            Suivi complet de toutes vos interventions
          </p>
        </div>

        {/* ================= STATS DASHBOARD ================= */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10">

          <StatCard label="Total" value={stats.total} color="blue" />
          <StatCard label="En attente" value={stats.pending} color="amber" />
          <StatCard label="En cours" value={stats.progress} color="sky" />
          <StatCard label="Terminées" value={stats.done} color="emerald" />
          <StatCard label="Annulées" value={stats.cancelled} color="red" />

        </div>

        {/* MESSAGE */}
        {msg && (
          <div className="mb-6 bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-xl">
            {msg}
          </div>
        )}

        {/* FILTERS */}
        <div className="flex flex-wrap gap-2 mb-8">
          {[
            ["ALL", "Toutes"],
            ...Object.entries(STATUS_CONFIG).map(([k, v]) => [k, v.label]),
          ].map(([k, label]) => (
            <button
              key={k}
              onClick={() => setFilter(k)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition
                ${
                  filter === k
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-500 border-gray-200 hover:border-blue-300 hover:text-blue-600"
                }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* CONTENT */}
        {loading ? (
          <p className="text-center text-blue-500 py-10">
            Chargement...
          </p>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 bg-white border border-dashed border-blue-200 rounded-2xl">
            <p className="text-4xl mb-3">📋</p>
            <p className="text-gray-500">Aucune intervention</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((iv) => (
              <InterventionCard
                key={iv.id}
                iv={iv}
                onClick={() => setSelected(iv)}
              />
            ))}
          </div>
        )}
      </div>

      {/* MODAL */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6">

            <h2 className="text-lg font-bold text-blue-900 mb-4">
              {selected.title}
            </h2>

            <div className="space-y-3">
              <Detail label="Description" value={selected.description} />
              <Detail label="Adresse" value={selected.address} />
            </div>

            <button
              onClick={() => setSelected(null)}
              className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl font-semibold"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}

/* ================= STATS CARD ================= */

function StatCard({ label, value, color }) {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    amber: "bg-amber-100 text-amber-700",
    sky: "bg-sky-100 text-sky-700",
    emerald: "bg-emerald-100 text-emerald-700",
    red: "bg-red-100 text-red-700",
  };

  return (
    <div className={`rounded-2xl p-4 shadow-sm border bg-white`}>
      <p className="text-xs text-gray-500">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${colors[color]}`}>
        {value}
      </p>
    </div>
  );
}

/* ================= CARD ================= */

function InterventionCard({ iv, onClick }) {
  const cfg = STATUS_CONFIG[iv.status] || STATUS_CONFIG.PENDING;

  return (
    <div
      onClick={onClick}
      className="bg-white border border-blue-100 rounded-2xl p-5 cursor-pointer hover:shadow-md hover:border-blue-300 transition"
    >
      <div className="flex justify-between mb-3">
        <h3 className="font-semibold text-blue-900">
          {iv.title}
        </h3>

        <span className={`text-xs px-3 py-1 rounded-full ${cfg.bg} ${cfg.color}`}>
          {cfg.label}
        </span>
      </div>

      <p className="text-sm text-gray-500">
        {iv.description?.slice(0, 60)}...
      </p>
    </div>
  );
}

/* ================= DETAIL ================= */

function Detail({ label, value }) {
  return (
    <div className="bg-blue-50 border border-blue-100 rounded-xl p-3">
      <p className="text-xs text-blue-500 uppercase font-semibold">
        {label}
      </p>
      <p className="text-sm text-gray-700">{value}</p>
    </div>
  );
}