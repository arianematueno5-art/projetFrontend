import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Briefcase, Bell, Clock, Wrench, CheckCircle2, Loader2,
  AlertTriangle, ChevronRight, Calendar, Phone, BarChart3,
} from "lucide-react";
import { Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS, ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement,
} from "chart.js";
import { useAuth } from "../../context/AuthContext";
import {
  getDashboard, getMyInterventions, getPendingRequests, changeInterventionStatus,
} from "../../api/technician.api";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const STATUS = {
  PENDING:     { label: "En attente", bg: "bg-orange-100", text: "text-orange-700", border: "border-orange-200", icon: Clock       },
  IN_PROGRESS: { label: "En cours",   bg: "bg-violet-100", text: "text-violet-700", border: "border-violet-200", icon: Wrench      },
  COMPLETED:   { label: "Terminée",   bg: "bg-green-100",  text: "text-green-700",  border: "border-green-200",  icon: CheckCircle2 },
  CANCELLED:   { label: "Annulée",    bg: "bg-red-100",    text: "text-red-700",    border: "border-red-200",    icon: AlertTriangle },
};

function StatusBadge({ status }) {
  const s = STATUS[status] ?? { label: status, bg: "bg-gray-100", text: "text-gray-600", border: "border-gray-200", icon: Clock };
  const Icon = s.icon;
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${s.bg} ${s.text} border ${s.border}`}>
      <Icon className="w-3 h-3" />{s.label}
    </span>
  );
}

export default function TechnicianDashboard() {
  const { user }  = useAuth();
  const navigate  = useNavigate();

  const [techProfile,   setTechProfile]   = useState(null);
  const [interventions, setInterventions] = useState([]);
  const [pending,       setPending]       = useState([]);
  const [loading,       setLoading]       = useState(true);
  const [updatingId,    setUpdatingId]    = useState(null);

  useEffect(() => {
    let mounted = true;
    const init = async () => {
      try {
        const [dashR, ivR, pendR] = await Promise.allSettled([
          getDashboard(), getMyInterventions(), getPendingRequests(),
        ]);
        if (!mounted) return;
        if (dashR.status === "fulfilled") setTechProfile(dashR.value.technician);
        setInterventions(ivR.status === "fulfilled" && Array.isArray(ivR.value) ? ivR.value : []);
        setPending(pendR.status === "fulfilled" && Array.isArray(pendR.value) ? pendR.value : []);
      } catch { /* silencieux */ }
      finally  { if (mounted) setLoading(false); }
    };
    init();
    return () => { mounted = false; };
  }, []);

  const handleStatusChange = async (e, id, next) => {
    e.stopPropagation();
    setUpdatingId(id);
    try {
      const up = await changeInterventionStatus(id, next);
      setInterventions(p => p.map(i => i.id === id ? up : i));
    } catch (err) { alert(err.message || "Erreur."); }
    finally       { setUpdatingId(null); }
  };

  const counts = useMemo(() => ({
    PENDING:     interventions.filter(i => i.status === "PENDING").length,
    IN_PROGRESS: interventions.filter(i => i.status === "IN_PROGRESS").length,
    COMPLETED:   interventions.filter(i => i.status === "COMPLETED").length,
    CANCELLED:   interventions.filter(i => i.status === "CANCELLED").length,
  }), [interventions]);

  const categoryData = useMemo(() => {
    const o = {};
    interventions.forEach(iv => {
      const c = iv.category?.description || "Autre";
      o[c] = (o[c] || 0) + 1;
    });
    return o;
  }, [interventions]);

  const sorted = useMemo(() =>
    [...interventions].sort((a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt)),
    [interventions]);

  const doughnutData = {
    labels: ["En attente", "En cours", "Terminée", "Annulée"],
    datasets: [{ data: [counts.PENDING, counts.IN_PROGRESS, counts.COMPLETED, counts.CANCELLED], backgroundColor: ["#f97316", "#8b5cf6", "#22c55e", "#ef4444"], borderWidth: 3 }],
  };

  const catLabels = Object.keys(categoryData);
  const barData = {
    labels: catLabels,
    datasets: [{ data: Object.values(categoryData), backgroundColor: "#8b5cf6", borderRadius: 10 }],
  };

  const doughnutOptions = { responsive: true, maintainAspectRatio: false, cutout: "70%", plugins: { legend: { position: "bottom" } } };
  const barOptions      = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } };

  const initials = user?.firstName
    ? (user.firstName[0] + (user.lastName?.[0] ?? "")).toUpperCase() : "?";

  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-white to-violet-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-violet-600" />
        <p className="text-gray-500">Chargement...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-white to-violet-50 p-6">

      {/* ── HEADER ── */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-violet-700 to-purple-600 flex items-center justify-center shadow-xl text-white font-bold text-xl">
            {initials}
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Bonjour, {user?.firstName} </h1>
            <p className="text-gray-500 mt-1">
              {techProfile?.status === "VALIDATED"
                ? <span className="text-green-600 font-semibold">✓ Compte vérifié</span>
                : <span className="text-amber-600 font-semibold">⏳ En attente de validation</span>}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-violet-100 shadow-lg px-5 py-4 flex items-center gap-4 cursor-pointer hover:shadow-xl transition"
          onClick={() => navigate("/technician/requests")}>
          <div className="relative w-14 h-14 rounded-2xl bg-violet-100 flex items-center justify-center">
            <Bell className="w-6 h-6 text-violet-700" />
            {pending.length > 0 && (
              <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center">
                {pending.length}
              </span>
            )}
          </div>
          <div>
            <p className="font-bold text-gray-900">{pending.length} demande{pending.length > 1 ? "s" : ""}</p>
            <p className="text-xs text-gray-500">en attente d'acceptation</p>
          </div>
        </div>
      </div>

      {interventions.length === 0 ? (
        <div className="bg-white rounded-3xl border border-violet-100 shadow-lg py-24 text-center">
          <Briefcase className="w-14 h-14 text-violet-300 mx-auto" />
          <h2 className="text-xl font-bold mt-4 text-gray-900">Aucune intervention</h2>
          <p className="text-gray-500 mt-2 mb-6">Acceptez des demandes pour voir votre tableau de bord.</p>
          <button onClick={() => navigate("/technician/requests")}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold hover:opacity-90 transition shadow-md shadow-violet-200">
            Voir les demandes disponibles
          </button>
        </div>
      ) : (
        <>
          {/* ── STAT CARDS ── */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
            {[
              ["Total",       interventions.length, Briefcase,    "from-violet-600 to-purple-600"],
              ["En attente",  counts.PENDING,        Clock,        "from-orange-500 to-amber-500" ],
              ["En cours",    counts.IN_PROGRESS,    Wrench,       "from-indigo-500 to-violet-600"],
              ["Terminées",   counts.COMPLETED,      CheckCircle2, "from-green-500 to-emerald-600"],
            ].map(([t, v, I, g]) => (
              <div key={t} className="bg-white rounded-3xl border border-violet-100 shadow-lg p-6 hover:-translate-y-1 transition">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${g} flex items-center justify-center mb-4`}>
                  <I className="w-6 h-6 text-white" />
                </div>
                <p className="text-3xl font-extrabold text-gray-900">{v}</p>
                <p className="text-gray-500 mt-1 text-sm">{t}</p>
              </div>
            ))}
          </div>

          {/* ── GRAPHIQUE DONUT ── */}
          <div className="bg-white rounded-3xl border border-violet-100 shadow-lg p-6 mb-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-violet-600" />
              </div>
              <h3 className="font-bold text-gray-900">Répartition des interventions</h3>
            </div>
            <div className="h-72 max-w-md mx-auto">
              <Doughnut data={doughnutData} options={doughnutOptions} />
            </div>
          </div>

          {/* ── GRAPHIQUE BARRES PAR CATÉGORIE ── */}
          {catLabels.length > 0 && (
            <div className="bg-white rounded-3xl border border-violet-100 shadow-lg p-6 mb-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-violet-600" />
                </div>
                <h3 className="font-bold text-gray-900">Interventions par catégorie</h3>
              </div>
              <div className="h-72">
                <Bar data={barData} options={barOptions} />
              </div>
            </div>
          )}

          {/* ── LISTE DES INTERVENTIONS ── */}
          <div className="bg-white rounded-3xl border border-violet-100 shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Mes interventions récentes</h2>
              <button onClick={() => navigate("/technician/interventions")}
                className="px-4 py-2 rounded-full bg-violet-100 text-violet-700 font-bold text-sm hover:bg-violet-200 transition">
                Voir tout ({interventions.length})
              </button>
            </div>

            <div className="space-y-4">
              {sorted.slice(0, 6).map(iv => (
                <div key={iv.id}
                  onClick={() => navigate(`/technician/interventions/${iv.id}`)}
                  className="w-full text-left bg-gradient-to-r from-white to-violet-50 hover:from-violet-50 hover:to-violet-100 border border-violet-100 hover:border-violet-300 rounded-3xl p-5 transition-all duration-300 hover:shadow-lg group cursor-pointer">

                  <div className="flex justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <StatusBadge status={iv.status} />
                        <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold">
                          {iv.category?.description || "Intervention"}
                        </span>
                        <span className="text-xs font-bold text-violet-500">
                          #DM-{String(iv.id).padStart(3, "0")}
                        </span>
                      </div>

                      <p className="text-base font-bold text-gray-900 mb-3 line-clamp-1">
                        {iv.description?.slice(0, 60)}{iv.description?.length > 60 ? "…" : ""}
                      </p>

                      <div className="flex flex-wrap gap-5 text-sm text-gray-500">
                        <span className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-violet-600" />
                          {new Date(iv.date || iv.createdAt).toLocaleDateString("fr-FR")}
                        </span>
                        {iv.particulier?.user && (
                          <span className="flex items-center gap-2 font-semibold text-violet-700">
                            <Phone className="w-4 h-4" />
                            {iv.particulier.user.firstName} {iv.particulier.user.lastName}
                          </span>
                        )}
                      </div>

                      {/* Actions rapides */}
                      {iv.status === "PENDING" && (
                        <button disabled={updatingId === iv.id}
                          onClick={e => handleStatusChange(e, iv.id, "IN_PROGRESS")}
                          className="mt-3 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white bg-orange-500 hover:bg-orange-600 disabled:opacity-40 transition">
                          {updatingId === iv.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <Clock className="w-3 h-3" />}
                          Démarrer
                        </button>
                      )}
                      {iv.status === "IN_PROGRESS" && (
                        <button disabled={updatingId === iv.id}
                          onClick={e => handleStatusChange(e, iv.id, "COMPLETED")}
                          className="mt-3 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white bg-violet-600 hover:bg-violet-500 disabled:opacity-40 transition">
                          {updatingId === iv.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <CheckCircle2 className="w-3 h-3" />}
                          Terminer
                        </button>
                      )}
                    </div>

                    <div className="flex items-center">
                      <ChevronRight className="w-6 h-6 text-violet-400 group-hover:text-violet-700 transition" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
