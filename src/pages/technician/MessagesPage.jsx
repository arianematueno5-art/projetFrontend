import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MessageSquare, Loader2, AlertTriangle, ChevronRight, Clock, CheckCircle2 } from "lucide-react";
import { getMyInterventions } from "../../api/technician.api";

const STATUS = {
  PENDING:     { label: "En attente", cls: "bg-amber-100 text-amber-700"   },
  IN_PROGRESS: { label: "En cours",   cls: "bg-blue-100 text-blue-700"     },
  COMPLETED:   { label: "Terminée",   cls: "bg-emerald-100 text-emerald-700" },
  CANCELLED:   { label: "Annulée",    cls: "bg-gray-100 text-gray-500"     },
};

export default function MessagesPage() {
  const navigate = useNavigate();
  const [items,   setItems]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");

  useEffect(() => {
    getMyInterventions()
      .then(data => setItems(Array.isArray(data) ? data : []))
      .catch(() => setError("Impossible de charger les conversations."))
      .finally(() => setLoading(false));
  }, []);

  // Trie : actives en premier, terminées ensuite
  const sorted = [...items].sort((a, b) => {
    const order = { IN_PROGRESS: 0, PENDING: 1, COMPLETED: 2, CANCELLED: 3 };
    return (order[a.status] ?? 9) - (order[b.status] ?? 9);
  });

  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-white via-violet-50 to-white flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="w-8 h-8 text-violet-600 animate-spin" />
        <p className="text-sm text-gray-500">Chargement des conversations...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-violet-50 to-white p-6">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center shadow-lg">
            <MessageSquare className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Messagerie</h1>
            <p className="text-sm text-gray-500">Vos conversations avec les clients</p>
          </div>
        </div>

        {error && (
          <div className="bg-white border border-red-100 rounded-2xl p-4 flex items-center gap-3 shadow-sm mb-5">
            <AlertTriangle className="w-5 h-5 text-red-400 shrink-0" />
            <p className="text-sm text-gray-700">{error}</p>
          </div>
        )}

        {sorted.length === 0 && !error ? (
          <div className="bg-white border border-violet-100 rounded-2xl py-20 text-center shadow-sm">
            <MessageSquare className="w-12 h-12 mx-auto text-violet-200 mb-4" />
            <h2 className="text-lg font-bold text-gray-900">Aucune conversation</h2>
            <p className="text-sm text-gray-500 mt-2">
              Acceptez des demandes pour démarrer une messagerie avec vos clients.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {sorted.map(iv => {
              const s      = STATUS[iv.status] ?? STATUS.PENDING;
              const client = iv.particulier?.user;
              const isActive = iv.status === "IN_PROGRESS" || iv.status === "PENDING";

              return (
                <button key={iv.id}
                  onClick={() => navigate(`/technician/interventions/${iv.id}`)}
                  className="w-full text-left bg-white border border-violet-100 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-violet-200 transition-all group">

                  <div className="flex items-center justify-between gap-3">

                    {/* Avatar + infos */}
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                        {((client?.firstName?.[0] ?? "") + (client?.lastName?.[0] ?? "")).toUpperCase() || "?"}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">
                          {client?.firstName} {client?.lastName}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {iv.category?.description ?? "Intervention"} — #DM-{String(iv.id).padStart(3,"0")}
                        </p>
                      </div>
                    </div>

                    {/* Droite : statut + indicateur */}
                    <div className="flex items-center gap-2 shrink-0">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${s.cls}`}>
                        {s.label}
                      </span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" title="Conversation active" />
                      )}
                      <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-violet-500 transition" />
                    </div>

                  </div>

                  {/* Aperçu description */}
                  <p className="text-xs text-gray-400 mt-2 ml-13 truncate pl-[52px]">
                    {iv.description?.slice(0, 80)}{iv.description?.length > 80 ? "…" : ""}
                  </p>

                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
