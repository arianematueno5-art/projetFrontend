import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ClipboardList, Loader2, Clock, CheckCircle2, AlertTriangle,
  Calendar, Phone, MessageSquare, Wrench, User, Search, SlidersHorizontal,
} from "lucide-react";
import { getMyInterventions, changeInterventionStatus } from "../../api/technician.api";

// ─── Config statuts ────────────────────────────────────────────────────────
const STATUS = {
  PENDING: {
    label: "En attente", dot: "bg-amber-400",
    badge: "bg-amber-50 text-amber-700 border border-amber-200",
    row:   "border-l-4 border-l-amber-400",
  },
  IN_PROGRESS: {
    label: "En cours", dot: "bg-blue-400",
    badge: "bg-blue-50 text-blue-700 border border-blue-200",
    row:   "border-l-4 border-l-blue-400",
  },
  COMPLETED: {
    label: "Terminée", dot: "bg-emerald-400",
    badge: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    row:   "border-l-4 border-l-emerald-400",
  },
  CANCELLED: {
    label: "Annulée", dot: "bg-gray-300",
    badge: "bg-gray-100 text-gray-500 border border-gray-200",
    row:   "border-l-4 border-l-gray-300",
  },
};

const StatusBadge = ({ status }) => {
  const s = STATUS[status] ?? { label: status, dot: "bg-gray-300", badge: "bg-gray-100 text-gray-500 border border-gray-200" };
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-semibold ${s.badge}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
};

const FILTERS = [
  { key: "all",         label: "Toutes"      },
  { key: "PENDING",     label: "En attente"  },
  { key: "IN_PROGRESS", label: "En cours"    },
  { key: "COMPLETED",   label: "Terminées"   },
  { key: "CANCELLED",   label: "Annulées"    },
];

// ─── Stat pill ─────────────────────────────────────────────────────────────
const StatPill = ({ label, value, color }) => (
  <div className={`flex flex-col items-center justify-center rounded-2xl border px-5 py-4 ${color}`}>
    <p className="text-2xl font-extrabold">{value}</p>
    <p className="text-xs mt-0.5 opacity-70 font-medium">{label}</p>
  </div>
);

export default function InterventionsPage() {
  const navigate    = useNavigate();
  const [items,      setItems]      = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState("");
  const [filter,     setFilter]     = useState("all");
  const [search,     setSearch]     = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    getMyInterventions()
      .then(d => setItems(Array.isArray(d) ? d : []))
      .catch(() => setError("Impossible de charger les interventions."))
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (id, next) => {
    setUpdatingId(id);
    try {
      const up = await changeInterventionStatus(id, next);
      setItems(prev => prev.map(i => i.id === id ? up : i));
    } catch (e) { alert(e.message || "Erreur."); }
    finally     { setUpdatingId(null); }
  };

  const counts = useMemo(() => ({
    total:       items.length,
    PENDING:     items.filter(i => i.status === "PENDING").length,
    IN_PROGRESS: items.filter(i => i.status === "IN_PROGRESS").length,
    COMPLETED:   items.filter(i => i.status === "COMPLETED").length,
  }), [items]);

  const filtered = useMemo(() => {
    let list = filter === "all" ? items : items.filter(i => i.status === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(iv =>
        iv.particulier?.user?.firstName?.toLowerCase().includes(q) ||
        iv.particulier?.user?.lastName?.toLowerCase().includes(q)  ||
        iv.category?.description?.toLowerCase().includes(q)        ||
        String(iv.id).includes(q)
      );
    }
    return list;
  }, [items, filter, search]);

  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-white to-violet-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="w-10 h-10 text-violet-600 animate-spin" />
        <p className="text-gray-500 text-sm">Chargement des interventions...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-white to-violet-50 p-6">
      <div className="max-w-6xl mx-auto">

        {/* ── HEADER ── */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-200">
              <ClipboardList className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900">Mes interventions</h1>
              <p className="text-sm text-gray-500 mt-0.5">Gérez et suivez toutes vos missions</p>
            </div>
          </div>

          {/* Barre de recherche */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Rechercher client, service..."
              className="pl-10 pr-4 py-2.5 text-sm rounded-xl border border-violet-100 bg-white text-gray-800 placeholder-gray-400 shadow-sm outline-none focus:ring-2 focus:ring-violet-400 w-64 transition" />
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 shadow-sm">
            <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {/* ── STAT PILLS ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-7">
          <StatPill label="Total"      value={counts.total}       color="bg-white border-violet-100 text-violet-700 shadow-sm" />
          <StatPill label="En attente" value={counts.PENDING}     color="bg-amber-50 border-amber-200 text-amber-700"           />
          <StatPill label="En cours"   value={counts.IN_PROGRESS} color="bg-blue-50 border-blue-200 text-blue-700"              />
          <StatPill label="Terminées"  value={counts.COMPLETED}   color="bg-emerald-50 border-emerald-200 text-emerald-700"     />
        </div>

        {/* ── FILTRES ── */}
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          <SlidersHorizontal className="w-4 h-4 text-gray-400 shrink-0" />
          {FILTERS.map(({ key, label }) => (
            <button key={key} onClick={() => setFilter(key)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                filter === key
                  ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md shadow-violet-200"
                  : "bg-white border border-violet-100 text-gray-600 hover:border-violet-300 shadow-sm"
              }`}>
              {label}
              {key !== "all" && counts[key] !== undefined && (
                <span className={`ml-1.5 text-xs ${filter === key ? "opacity-80" : "text-gray-400"}`}>
                  ({counts[key]})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ── CONTENU ── */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-violet-100 rounded-3xl py-24 text-center shadow-sm">
            <ClipboardList className="w-14 h-14 mx-auto text-violet-200 mb-4" />
            <h2 className="text-lg font-bold text-gray-900">Aucune intervention</h2>
            <p className="text-sm text-gray-400 mt-2 max-w-xs mx-auto">
              {search ? "Aucun résultat pour cette recherche." : filter === "all" ? "Acceptez des demandes clients pour commencer." : "Aucune intervention dans cette catégorie."}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(iv => {
              const s      = STATUS[iv.status] ?? STATUS.PENDING;
              const client = iv.particulier?.user;
              const isActive = iv.status === "PENDING" || iv.status === "IN_PROGRESS";

              return (
                <div key={iv.id}
                  className={`bg-white rounded-2xl shadow-sm border border-violet-50 overflow-hidden hover:shadow-md transition-all duration-200 ${s.row}`}>

                  <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">

                    {/* ── Gauche : ID + infos ── */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-sm font-extrabold text-violet-600">
                          #DM-{String(iv.id).padStart(3, "0")}
                        </span>
                        <StatusBadge status={iv.status} />
                        {iv.category?.description && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-violet-100 text-violet-700">
                            <Wrench className="w-3 h-3" />
                            {iv.category.description}
                          </span>
                        )}
                      </div>

                      {/* Description courte */}
                      {iv.description && (
                        <p className="text-sm text-gray-600 line-clamp-1 mb-2">
                          {iv.description}
                        </p>
                      )}

                      {/* Méta client */}
                      <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400">
                        {client && (
                          <span className="flex items-center gap-1.5 font-medium text-gray-600">
                            <User className="w-3.5 h-3.5 text-violet-400" />
                            {client.firstName} {client.lastName}
                          </span>
                        )}
                        {client?.phoneNumber && (
                          <a href={`tel:${client.phoneNumber}`}
                            className="flex items-center gap-1.5 text-orange-500 hover:text-orange-600 transition font-medium">
                            <Phone className="w-3.5 h-3.5" />
                            {client.phoneNumber}
                          </a>
                        )}
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-gray-400" />
                          {new Date(iv.date || iv.createdAt).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" })}
                        </span>
                      </div>
                    </div>

                    {/* ── Droite : actions ── */}
                    <div className="flex items-center gap-2 shrink-0 flex-wrap">

                      {/* Changer statut */}
                      {iv.status === "PENDING" && (
                        <button disabled={updatingId === iv.id}
                          onClick={() => handleStatusChange(iv.id, "IN_PROGRESS")}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-90 disabled:opacity-40 transition shadow-sm shadow-orange-100">
                          {updatingId === iv.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Clock className="w-3.5 h-3.5" />}
                          Démarrer
                        </button>
                      )}
                      {iv.status === "IN_PROGRESS" && (
                        <button disabled={updatingId === iv.id}
                          onClick={() => handleStatusChange(iv.id, "COMPLETED")}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-500 to-green-500 hover:opacity-90 disabled:opacity-40 transition shadow-sm shadow-emerald-100">
                          {updatingId === iv.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                          Terminer
                        </button>
                      )}

                      {/* Chat */}
                      {isActive && (
                        <button onClick={() => navigate(`/technician/interventions/${iv.id}`)}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-violet-50 text-violet-600 border border-violet-200 hover:bg-violet-100 transition">
                          <MessageSquare className="w-3.5 h-3.5" />
                          Chat
                        </button>
                      )}

                      {/* Voir détails */}
                      <button onClick={() => navigate(`/technician/interventions/${iv.id}`)}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100 transition">
                        Détails
                      </button>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
