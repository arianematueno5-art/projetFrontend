// src/pages/client/ClientDashboard.jsx
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Loader2, ClipboardList } from "lucide-react";
import { getMyRequests } from "../../api/client.api";
import { useAuth } from "../../context/AuthContext";
import RequestCard from "./RequestCard";

const FILTERS = [
  { key: "all", label: "Toutes" },
  { key: "pending", label: "En attente" },
  { key: "in_progress", label: "En cours" },
  { key: "completed", label: "Terminées" },
];

const ClientDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    let mounted = true;

    const fetchData = async () => {
      try {
        const data = await getMyRequests();
        if (mounted) setRequests(data);
      } catch (err) {
        console.error(err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchData();
    return () => (mounted = false);
  }, []);

  const counts = useMemo(() => ({
    all: requests.length,
    pending: requests.filter(r => r.status === "pending").length,
    in_progress: requests.filter(r => r.status === "in_progress").length,
    completed: requests.filter(r => r.status === "completed").length,
  }), [requests]);

  const filteredRequests = useMemo(() => {
    return filter === "all"
      ? requests
      : requests.filter(r => r.status === filter);
  }, [requests, filter]);

  const firstName = user?.name?.split(" ")[0] ?? "Utilisateur";

  return (
    <div className="min-h-screen p-6 text-white">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">

        <div>
          <p className="text-violet-400 text-sm font-semibold">
            Tableau de bord client
          </p>

          <h1 className="text-3xl font-bold mt-1 text-white">
            Bonjour {firstName} 
          </h1>

          <p className="text-gray-400 mt-2 text-sm">
            Suivez vos demandes et interventions en temps réel
          </p>
        </div>

        <button
          onClick={() => navigate("/client/new")}
          className="
            flex items-center gap-2
            px-5 py-3 rounded-xl
            bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500
            text-white font-medium
            shadow-lg shadow-violet-500/20
            transition hover:scale-[1.02]
          "
        >
          <Plus className="w-5 h-5" />
          Nouvelle demande
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">

        {[
          { label: "Total demandes", value: counts.all, color: "text-white" },
          { label: "En cours", value: counts.in_progress, color: "text-violet-400" },
          { label: "Terminées", value: counts.completed, color: "text-emerald-400" },
        ].map((item) => (
          <div
            key={item.label}
            className="
              p-6 rounded-2xl
              bg-white/5
              border border-white/10
              backdrop-blur-sm
              hover:bg-white/10
              transition
            "
          >
            <p className="text-gray-400 text-sm">{item.label}</p>
            <h2 className={`text-4xl font-bold mt-2 ${item.color}`}>
              {item.value}
            </h2>
          </div>
        ))}

      </div>

      {/* FILTERS */}
      <div className="flex flex-wrap gap-3 mb-8">

        {FILTERS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`
              px-4 py-2 rounded-xl text-sm font-medium transition-all
              ${
                filter === key
                  ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20"
                  : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10"
              }
            `}
          >
            {label}

            {key !== "all" && (
              <span className="ml-2 text-xs opacity-70">
                ({counts[key]})
              </span>
            )}
          </button>
        ))}

      </div>

      {/* CONTENT */}
      {loading ? (
        <div className="flex justify-center py-24">
          <Loader2 className="w-10 h-10 text-violet-400 animate-spin" />
        </div>
      ) : filteredRequests.length === 0 ? (
        <div className="
          text-center py-20
          rounded-3xl
          bg-white/5
          border border-white/10
          backdrop-blur-sm
        ">
          <ClipboardList className="w-14 h-14 mx-auto text-violet-400/50 mb-4" />

          <h3 className="text-xl font-semibold text-white">
            Aucune demande trouvée
          </h3>

          <p className="text-gray-400 mt-2 text-sm">
            Vous n'avez aucune intervention dans cette catégorie.
          </p>

          <button
            onClick={() => navigate("/client/new")}
            className="
              mt-6 px-5 py-3 rounded-xl
              bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400
              text-white transition
            "
          >
            Créer une demande
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRequests.map((req) => (
            <div
              key={req.id}
              className="
                bg-white/5
                border border-white/10
                backdrop-blur-sm
                rounded-2xl
                hover:bg-white/10
                transition
              "
            >
              <RequestCard
                request={req}
                onClick={() => navigate(`/client/requests/${req.id}`)}
              />
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default ClientDashboard;