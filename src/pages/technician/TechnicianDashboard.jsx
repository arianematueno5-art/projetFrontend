// src/pages/technician/TechnicianDashboard.jsx

import { useEffect, useMemo, useState } from "react";
import { ClipboardList, Loader2, Bell, CheckCheck, Play, AlertTriangle, Minus, ArrowDown, Calendar, User } from "lucide-react";
import InterventionCard from "./InterventionCard";

// ─────────────────────────────────────────────
// Remplacez ces imports par vos vrais appels API
// ─────────────────────────────────────────────
// import { getMyInterventions, changeInterventionStatus } from "../../api/technician.api";
// import { getPendingRequests, acceptRequest } from "../../api/technician.api";

// ── Mock API temporaire (supprimez quand vous branchez le vrai backend) ──
const mockInterventions = [];
const mockPendingRequests = []; // demandes clients en attente d'assignation
// ────────────────────────────────────────────────────────────────────────

const TABS = [
  { key: "requests",  label: "Nouvelles demandes" },
  { key: "mine",      label: "Mes interventions"  },
];

const priorityConfig = {
  high:   { label: "Urgent",          icon: AlertTriangle, color: "text-red-500"   },
  medium: { label: "Priorité moyenne", icon: Minus,         color: "text-amber-500" },
  low:    { label: "Priorité basse",   icon: ArrowDown,     color: "text-gray-400"  },
};

const filters = [
  { key: "all",         label: "Toutes"     },
  { key: "pending",     label: "En attente" },
  { key: "in_progress", label: "En cours"   },
  { key: "completed",   label: "Terminées"  },
];

// ── Carte pour les demandes clients en attente ──
const PendingRequestCard = ({ request, onAccept, accepting }) => {
  const r = request;
  const prio = priorityConfig[r.priority] ?? priorityConfig.low;
  const PrioIcon = prio.icon;

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-gray-900 mb-1">{r.title}</h3>
          <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{r.description}</p>
        </div>
        <span className="shrink-0 text-xs font-medium px-2 py-0.5 rounded bg-amber-50 text-amber-700">
          {r.category}
        </span>
      </div>

      <div className="flex items-center gap-4 mb-4 text-xs">
        <span className={`flex items-center gap-1.5 ${prio.color}`}>
          <PrioIcon className="w-3.5 h-3.5" />
          {prio.label}
        </span>
        <span className="flex items-center gap-1.5 text-gray-400">
          <User className="w-3.5 h-3.5" />
          {r.clientName ?? "Client"}
        </span>
        {r.scheduledAt && (
          <span className="flex items-center gap-1.5 text-gray-400">
            <Calendar className="w-3.5 h-3.5" />
            {new Date(r.scheduledAt).toLocaleDateString("fr-FR")}
          </span>
        )}
      </div>

      <button
        disabled={accepting === r.id}
        onClick={() => onAccept(r.id)}
        className="flex items-center gap-1.5 px-3 py-1.5 bg-violet-50 hover:bg-violet-100 text-violet-700 text-xs font-medium rounded-lg transition-colors disabled:opacity-50"
      >
        {accepting === r.id
          ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
          : <CheckCheck className="w-3.5 h-3.5" />
        }
        Accepter la demande
      </button>
    </div>
  );
};

// ── Dashboard principal ──
const TechnicianDashboard = () => {
  const [tab, setTab]                   = useState("requests");
  const [interventions, setInterventions] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [loading, setLoading]           = useState(true);
  const [updatingId, setUpdatingId]     = useState(null);
  const [accepting, setAccepting]       = useState(null);
  const [filter, setFilter]             = useState("all");

  // ── Chargement initial ──
  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        // ✅ Branchez vos vrais appels API ici :
        // const [interventionsData, requestsData] = await Promise.all([
        //   getMyInterventions(),
        //   getPendingRequests(),   // demandes clients sans technicien assigné
        // ]);
        // if (mounted) {
        //   setInterventions(interventionsData);
        //   setPendingRequests(requestsData);
        // }

        // Mock temporaire :
        if (mounted) {
          setInterventions(mockInterventions);
          setPendingRequests(mockPendingRequests);
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, []);

  // ── Changer le statut d'une intervention ──
  const changeStatus = async (id, newStatus) => {
    setUpdatingId(id);
    try {
      // ✅ Appelez votre API : await changeInterventionStatus(id, newStatus);
      setInterventions(prev =>
        prev.map(i => i.id === id ? { ...i, status: newStatus } : i)
      );
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  // ── Accepter une demande client ──
  const acceptRequest = async (requestId) => {
    setAccepting(requestId);
    try {
      // ✅ Appelez votre API : const newIntervention = await acceptRequest(requestId);
      // setInterventions(prev => [...prev, newIntervention]);
      // setPendingRequests(prev => prev.filter(r => r.id !== requestId));

      // Mock temporaire :
      const req = pendingRequests.find(r => r.id === requestId);
      if (req) {
        setInterventions(prev => [...prev, { ...req, status: "pending" }]);
        setPendingRequests(prev => prev.filter(r => r.id !== requestId));
        setTab("mine"); // bascule sur "Mes interventions" après acceptation
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAccepting(null);
    }
  };

  // ── Compteurs ──
  const counts = useMemo(() => ({
    all:         interventions.length,
    pending:     interventions.filter(i => i.status === "pending").length,
    in_progress: interventions.filter(i => i.status === "in_progress").length,
    completed:   interventions.filter(i => i.status === "completed").length,
  }), [interventions]);

  const filtered = useMemo(() =>
    filter === "all" ? interventions : interventions.filter(i => i.status === filter),
    [interventions, filter]
  );

  return (
    <div className="p-6">

      {/* ── Header ── */}
      <div className="mb-6">
        <h1 className="text-lg font-medium text-gray-900">Tableau de bord technicien</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Gérez vos interventions et acceptez de nouvelles demandes
        </p>
      </div>

      {/* ── Stat pills ── */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <div className="bg-violet-50 rounded-lg px-3 py-2 text-center min-w-[80px]">
          <p className="text-lg font-medium text-violet-700">{pendingRequests.length}</p>
          <p className="text-xs text-violet-600">Nouvelles</p>
        </div>
        <div className="bg-amber-50 rounded-lg px-3 py-2 text-center min-w-[80px]">
          <p className="text-lg font-medium text-amber-700">{counts.pending}</p>
          <p className="text-xs text-amber-600">En attente</p>
        </div>
        <div className="bg-blue-50 rounded-lg px-3 py-2 text-center min-w-[80px]">
          <p className="text-lg font-medium text-blue-700">{counts.in_progress}</p>
          <p className="text-xs text-blue-600">En cours</p>
        </div>
        <div className="bg-green-50 rounded-lg px-3 py-2 text-center min-w-[80px]">
          <p className="text-lg font-medium text-green-700">{counts.completed}</p>
          <p className="text-xs text-green-600">Terminées</p>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="flex gap-2 mb-5 border-b border-gray-100 pb-2">
        {TABS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`relative px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
              tab === key
                ? "text-violet-700 bg-violet-50"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
            }`}
          >
            {label}
            {/* Badge pour les nouvelles demandes */}
            {key === "requests" && pendingRequests.length > 0 && (
              <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-[10px] font-bold bg-red-500 text-white rounded-full">
                {pendingRequests.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── Contenu : Nouvelles demandes ── */}
      {tab === "requests" && (
        loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="w-6 h-6 text-gray-400 animate-spin" />
          </div>
        ) : pendingRequests.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <Bell className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p className="text-sm">Aucune nouvelle demande client pour l'instant</p>
          </div>
        ) : (
          <div className="space-y-3">
            {pendingRequests.map(req => (
              <PendingRequestCard
                key={req.id}
                request={req}
                onAccept={acceptRequest}
                accepting={accepting}
              />
            ))}
          </div>
        )
      )}

      {/* ── Contenu : Mes interventions ── */}
      {tab === "mine" && (
        <>
          {/* Filtres */}
          <div className="flex gap-2 mb-5 flex-wrap">
            {filters.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  filter === key
                    ? "bg-green-50 text-green-700"
                    : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                {label}
                {key !== "all" && (
                  <span className="ml-1.5 opacity-60">({counts[key] ?? 0})</span>
                )}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="w-6 h-6 text-gray-400 animate-spin" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <ClipboardList className="w-10 h-10 mx-auto mb-3 opacity-40" />
              <p className="text-sm">
                {filter === "all"
                  ? "Aucune intervention assignée — acceptez des demandes dans l'onglet précédent"
                  : "Aucune intervention dans cette catégorie"}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map(intervention => (
                <InterventionCard
                  key={intervention.id}
                  intervention={intervention}
                  updatingId={updatingId}
                  onChangeStatus={changeStatus}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TechnicianDashboard;
