import { useEffect, useState } from "react";
import {
  Users,
  ClipboardList,
  Clock,
  CheckCircle2,
} from "lucide-react";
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

  const stats = {
    total: interventions.length,
    inProgress: interventions.filter(
      (i) => i.status === "in_progress"
    ).length,
    pending: interventions.filter(
      (i) => i.status === "pending"
    ).length,
    completed: interventions.filter(
      (i) => i.status === "completed"
    ).length,
  };

  const cards = [
    {
      label: "Techniciens",
      value: technicians.length,
      icon: Users,
      color: "text-blue-700 bg-blue-50",
    },
    {
      label: "Total interventions",
      value: stats.total,
      icon: ClipboardList,
      color: "text-gray-600 bg-gray-100",
    },
    {
      label: "En cours",
      value: stats.inProgress,
      icon: Clock,
      color: "text-blue-700 bg-blue-50",
    },
    {
      label: "Terminées",
      value: stats.completed,
      icon: CheckCircle2,
      color: "text-green-700 bg-green-50",
    },
  ];

  const statusLabel = {
    pending: "En attente",
    in_progress: "En cours",
    completed: "Terminé",
    cancelled: "Annulé",
  };

  const statusClass = {
    pending: "bg-amber-50 text-amber-700",
    in_progress: "bg-blue-50 text-blue-700",
    completed: "bg-green-50 text-green-700",
    cancelled: "bg-gray-100 text-gray-600",
  };

  return (
    <div className="p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-lg font-medium text-gray-900">
          Bonjour, {user?.name ?? "Admin"}
        </h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Voici l'état de vos opérations aujourd'hui
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="bg-gray-50 rounded-lg p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                className={`w-7 h-7 rounded-md flex items-center justify-center ${color}`}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>
              <p className="text-xs text-gray-500">
                {label}
              </p>
            </div>
            <p className="text-2xl font-medium text-gray-900">
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

        <div className="px-5 py-3.5 border-b border-gray-100">
          <h2 className="text-sm font-medium text-gray-900">
            Dernières interventions
          </h2>
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-xs text-gray-500">
              <th className="text-left px-5 py-2.5 font-medium">
                Titre
              </th>
              <th className="text-left px-5 py-2.5 font-medium">
                Statut
              </th>
              <th className="text-left px-5 py-2.5 font-medium">
                Technicien
              </th>
            </tr>
          </thead>

          <tbody>
            {interventions.slice(0, 5).map((i) => (
              <tr
                key={i.id}
                className="border-t border-gray-100"
              >
                <td className="px-5 py-3 text-gray-900">
                  {i.title}
                </td>

                <td className="px-5 py-3">
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded ${
                      statusClass[i.status]
                    }`}
                  >
                    {statusLabel[i.status]}
                  </span>
                </td>

                <td className="px-5 py-3 text-gray-500">
                  {i.technician?.name || (
                    <span className="italic text-gray-400">
                      Non assigné
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
};

export default AdminOverview;