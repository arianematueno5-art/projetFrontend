import { useEffect, useMemo, useState } from "react";
import {
  Users,
  ClipboardList,
  Clock,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Wrench,
} from "lucide-react";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);
import {
  getAllInterventions,
  getTechnicians,
} from "../../api/admin.api";
import { useAuth } from "../../context/AuthContext";

const AdminOverview = () => {
  const { user } = useAuth();

  const [interventions, setInterventions] = useState([]);
  const [technicians, setTechnicians] = useState([]);

  useEffect(() => {
    getAllInterventions().then(setInterventions);
    getTechnicians().then(setTechnicians);
  }, []);

  const stats = useMemo(() => ({
    total: interventions.length,
    inProgress: interventions.filter((i) => i.status === "in_progress").length,
    pending: interventions.filter((i) => i.status === "pending").length,
    completed: interventions.filter((i) => i.status === "completed").length,
    assigned: interventions.filter((i) => i.technician).length,
  }), [interventions]);

  const cards = [
    {
      label: "Techniciens",
      value: technicians.length,
      icon: Users,
      color: "text-violet-600 bg-violet-50",
      accent: "from-violet-500 to-purple-600",
    },
    {
      label: "Interventions",
      value: stats.total,
      icon: ClipboardList,
      color: "text-blue-600 bg-blue-50",
      accent: "from-blue-500 to-cyan-500",
    },
    {
      label: "En cours",
      value: stats.inProgress,
      icon: Clock,
      color: "text-amber-600 bg-amber-50",
      accent: "from-amber-500 to-orange-500",
    },
    {
      label: "Terminées",
      value: stats.completed,
      icon: CheckCircle2,
      color: "text-emerald-600 bg-emerald-50",
      accent: "from-emerald-500 to-green-600",
    },
  ];

  const statusLabel = {
    pending: "En attente",
    in_progress: "En cours",
    completed: "Terminé",
    cancelled: "Annulé",
  };

  const statusClass = {
    pending: "bg-amber-50 text-amber-700 border border-amber-200",
    in_progress: "bg-blue-50 text-blue-700 border border-blue-200",
    completed: "bg-green-50 text-green-700 border border-green-200",
    cancelled: "bg-gray-100 text-gray-600 border border-gray-200",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50 p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="rounded-3xl border border-violet-100 bg-white/80 p-6 shadow-sm backdrop-blur">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-3 py-1 text-sm font-medium text-violet-700">
                <Sparkles className="h-4 w-4" />
                Tableau de bord administrateur
              </div>
              <h1 className="mt-3 text-2xl font-semibold text-slate-900">
                Bonjour, {user?.firstName || user?.name || "Admin"}
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Suivez les interventions, la charge des techniciens et l'activité globale de la plateforme.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              <div className="flex items-center gap-2 font-semibold">
                <TrendingUp className="h-4 w-4" />
                Tendance du jour
              </div>
              <p className="mt-1 text-emerald-600">
                {stats.assigned} interventions assignées
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {cards.map(({ label, value, icon: Icon, color, accent }) => (
            <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className={`inline-flex rounded-xl p-2.5 ${color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-4 text-sm text-slate-500">{label}</p>
              <p className="mt-1 text-3xl font-semibold text-slate-900">{value}</p>
              <div className={`mt-4 h-1.5 rounded-full bg-gradient-to-r ${accent}`} />
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-800 mb-3">Interventions par mois (Juil - Déc {new Date().getFullYear()})</h3>
            <Bar
              options={{
                responsive: true,
                interaction: { intersect: false, mode: 'index' },
                plugins: {
                  legend: { display: false },
                  tooltip: { enabled: true, mode: 'index' },
                  title: { display: false },
                },
              }}
              data={(function () {
                const yr = new Date().getFullYear();
                const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
                // Show July (index 6) through December (index 11)
                const months = monthNames.slice(6, 12);
                const counts = new Array(months.length).fill(0);
                interventions.forEach((it) => {
                  const d = new Date(it.date || it.createdAt);
                  if (!isNaN(d) && d.getFullYear() === yr) {
                    const m = d.getMonth();
                    if (m >= 6 && m <= 11) {
                      counts[m - 6] += 1; // map July->0 ... December->5
                    }
                  }
                });
                return {
                  labels: months,
                  datasets: [
                    {
                      label: `Interventions ${yr}`,
                      data: counts,
                      backgroundColor: counts.map(() => 'rgba(59,130,246,0.9)'),
                      borderRadius: 8,
                    },
                  ],
                };
              })()}
            />
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-800 mb-3">Channel Mix</h3>
            <Doughnut
              options={{
                responsive: true,
                plugins: { legend: { position: 'bottom' }, tooltip: { enabled: true } },
              }}
              data={(function () {
                const map = { pending: 0, in_progress: 0, completed: 0, cancelled: 0 };
                interventions.forEach((it) => {
                  const s = (it.status || '').toLowerCase();
                  if (s in map) map[s] += 1;
                });
                const labels = ['En attente', 'En cours', 'Terminées', 'Annulé'];
                const data = [map.pending, map.in_progress, map.completed, map.cancelled];
                return {
                  labels,
                  datasets: [
                    {
                      data,
                      backgroundColor: ['#f59e0b', '#3b82f6', '#10b981', '#ef4444'],
                    },
                  ],
                };
              })()}
            />
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Dernières interventions</h2>
              <p className="text-sm text-slate-500">Vue rapide de l’activité récente</p>
            </div>
            <div className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
              {stats.total} au total
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-slate-50 text-left text-slate-500">
                      <th className="px-5 py-3 font-semibold">Titre</th>
                      <th className="px-5 py-3 font-semibold">Statut</th>
                  <th className="px-5 py-3 font-semibold">Technicien</th>
                </tr>
              </thead>
              <tbody>
                      {interventions.slice(0, 6).map((i) => (
                  <tr key={i.id} className="border-t border-slate-100 hover:bg-slate-50/70">
                    <td className="px-5 py-3 text-slate-800">
                      <div className="flex items-center gap-2">
                        <Wrench className="h-4 w-4 text-violet-500" />
                        {i.title || "Intervention"}
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusClass[i.status]}`}>
                        {statusLabel[i.status] || "Inconnu"}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-slate-600">
                      {i.technician?.name || (
                        <span className="italic text-slate-400">Non assigné</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;