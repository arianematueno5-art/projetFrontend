import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MessageSquare, Loader2, AlertTriangle, ChevronRight,
  Plus, Clock, Wrench, CheckCircle2, XCircle, Search,
  User, Calendar,
} from "lucide-react";
import { getMyRequests } from "../../api/client.api";

const STATUS = {
  pending: {
    label: "En attente",
    icon: Clock,
    bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200",
    dot: "bg-amber-400",
    rowBorder: "border-l-amber-400",
  },
  in_progress: {
    label: "En cours",
    icon: Wrench,
    bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200",
    dot: "bg-blue-400",
    rowBorder: "border-l-blue-400",
  },
  completed: {
    label: "Terminé",
    icon: CheckCircle2,
    bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200",
    dot: "bg-emerald-400",
    rowBorder: "border-l-emerald-400",
  },
  cancelled: {
    label: "Annulé",
    icon: XCircle,
    bg: "bg-gray-100", text: "text-gray-500", border: "border-gray-200",
    dot: "bg-gray-300",
    rowBorder: "border-l-gray-300",
  },
};

export default function ClientMessagesPage() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState("");
  const [search,   setSearch]   = useState("");

  useEffect(() => {
    getMyRequests()
      .then(d => setRequests(Array.isArray(d) ? d : []))
      .catch(() => setError("Impossible de charger les conversations."))
      .finally(() => setLoading(false));
  }, []);

  const sorted = [...requests].sort((a, b) => {
    const order = { in_progress: 0, pending: 1, completed: 2, cancelled: 3 };
    return (order[a.status] ?? 9) - (order[b.status] ?? 9);
  });

  const filtered = sorted.filter(r => {
    const q = search.toLowerCase();
    return !q ||
      (r.title ?? "").toLowerCase().includes(q) ||
      (r.category ?? "").toLowerCase().includes(q) ||
      (r.technician?.name ?? "").toLowerCase().includes(q);
  });

  const activeCount = requests.filter(r => r.status === "in_progress" || r.status === "pending").length;

  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-white to-violet-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="w-10 h-10 text-violet-600 animate-spin" />
        <p className="text-gray-500">Chargement des conversations...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-white to-violet-50 p-6">
      <div className="max-w-3xl mx-auto">

        {/* ── HEADER ── */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center shadow-xl shadow-violet-200">
              <MessageSquare className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900">Messagerie</h1>
              <p className="text-sm text-gray-500 mt-0.5">
                {activeCount > 0
                  ? <span className="text-violet-600 font-semibold">{activeCount} conversation{activeCount > 1 ? "s" : ""} active{activeCount > 1 ? "s" : ""}</span>
                  : "Vos échanges avec les techniciens"}
              </p>
            </div>
          </div>
          <button onClick={() => navigate("/client/new")}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 transition shadow-lg shadow-violet-200 hover:scale-[1.02]">
            <Plus className="w-4 h-4" /> Nouvelle demande
          </button>
        </div>

        {/* ── SEARCH ── */}
        {requests.length > 0 && (
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Rechercher par titre, catégorie, technicien..."
              className="w-full pl-11 pr-4 py-3 text-sm rounded-2xl border border-violet-100 bg-white text-gray-800 placeholder-gray-400 shadow-sm outline-none focus:ring-2 focus:ring-violet-400 transition" />
          </div>
        )}

        {/* ── ERROR ── */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center gap-3 mb-5 shadow-sm">
            <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {/* ── VIDE ── */}
        {filtered.length === 0 && !error ? (
          <div className="bg-white border border-violet-100 rounded-3xl py-24 text-center shadow-sm">
            <div className="w-16 h-16 rounded-2xl bg-violet-100 flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-8 h-8 text-violet-400" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">
              {search ? "Aucun résultat" : "Aucune conversation"}
            </h2>
            <p className="text-gray-400 mt-2 text-sm max-w-xs mx-auto">
              {search ? "Essayez un autre terme de recherche." : "Créez une demande d'intervention pour démarrer un échange avec un technicien."}
            </p>
            {!search && (
              <button onClick={() => navigate("/client/new")}
                className="mt-6 px-6 py-3 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:opacity-90 transition shadow-md shadow-violet-200">
                Créer ma première demande
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(req => {
              const s        = STATUS[req.status] ?? STATUS.pending;
              const Icon     = s.icon;
              const isActive = req.status === "in_progress" || req.status === "pending";
              const date     = req.createdAt ? new Date(req.createdAt).toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) : null;

              return (
                <div key={req.id}
                  onClick={() => navigate(`/client/requests/${req.id}`)}
                  className={`bg-white border border-violet-50 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden border-l-4 ${s.rowBorder} cursor-pointer group`}>

                  <div className="p-5 flex items-center gap-4">

                    {/* Icône statut */}
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${s.bg} ${s.border}`}>
                      <Icon className={`w-5 h-5 ${s.text}`} />
                    </div>

                    {/* Contenu */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <p className="text-sm font-bold text-gray-900 truncate">
                          {req.title ?? `Demande #${String(req.id).padStart(3, "0")}`}
                        </p>
                        {isActive && (
                          <span className="flex items-center gap-1 text-[10px] font-bold text-green-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                            Actif
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
                        {req.category && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-violet-50 text-violet-600 font-semibold border border-violet-100">
                            <Wrench className="w-3 h-3" />{req.category}
                          </span>
                        )}
                        {req.technician?.name ? (
                          <span className="flex items-center gap-1 font-medium text-gray-600">
                            <User className="w-3 h-3 text-violet-400" />{req.technician.name}
                          </span>
                        ) : (
                          <span className="italic text-gray-400">Technicien non assigné</span>
                        )}
                        {date && (
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />{date}
                          </span>
                        )}
                      </div>
                      {req.description && (
                        <p className="text-xs text-gray-400 mt-1.5 line-clamp-1">
                          {req.description}
                        </p>
                      )}
                    </div>

                    {/* Droite */}
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${s.bg} ${s.text} ${s.border}`}>
                        {s.label}
                      </span>
                      <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-violet-500 transition" />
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
