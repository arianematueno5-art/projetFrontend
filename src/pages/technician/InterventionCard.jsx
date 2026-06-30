// src/pages/technician/InterventionCard.jsx

import {
  Calendar,
  Play,
  CheckCheck,
  Loader2,
  AlertTriangle,
  Minus,
  ArrowDown,
} from "lucide-react";

const priorityConfig = {
  high: {
    label: "Priorité haute",
    icon: AlertTriangle,
    color: "text-red-600",
  },
  medium: {
    label: "Priorité moyenne",
    icon: Minus,
    color: "text-amber-600",
  },
  low: {
    label: "Priorité basse",
    icon: ArrowDown,
    color: "text-gray-400",
  },
};

const statusBadge = {
  pending: "bg-amber-50 text-amber-700",
  in_progress: "bg-blue-50 text-blue-700",
  completed: "bg-green-50 text-green-700",
  cancelled: "bg-gray-100 text-gray-500",
};

const statusLabel = {
  pending: "En attente",
  in_progress: "En cours",
  completed: "Terminé",
  cancelled: "Annulé",
};

const InterventionCard = ({
  intervention,
  updatingId,
  onChangeStatus,
}) => {
  const i = intervention;

  const isUpdating = updatingId === i.id;

  const isDone =
    i.status === "completed" ||
    i.status === "cancelled";

  const prio =
    priorityConfig[i.priority] ||
    priorityConfig.low;

  const PrioIcon = prio.icon;

  const scheduledDate = i.scheduledAt
    ? new Date(i.scheduledAt).toLocaleDateString(
        "fr-FR",
        {
          day: "numeric",
          month: "long",
          year: "numeric",
        }
      )
    : null;

  return (
    <div
      className={`bg-white border border-gray-200 rounded-xl p-5 transition-opacity ${
        isDone ? "opacity-60" : ""
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0">
          <h3 className="text-sm font-medium text-gray-900 mb-1">
            {i.title}
          </h3>

          <p className="text-xs text-gray-500 leading-relaxed">
            {i.description}
          </p>
        </div>

        <span
          className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded ${
            statusBadge[i.status]
          }`}
        >
          {statusLabel[i.status]}
        </span>
      </div>

      {/* Meta */}
      <div className="flex items-center gap-4 mb-4">
        <span
          className={`flex items-center gap-1.5 text-xs ${prio.color}`}
        >
          <PrioIcon className="w-3.5 h-3.5" />
          {prio.label}
        </span>

        {scheduledDate && (
          <span className="flex items-center gap-1.5 text-xs text-gray-400">
            <Calendar className="w-3.5 h-3.5" />
            {scheduledDate}
          </span>
        )}
      </div>

      {/* Actions */}
      {!isDone && (
        <div className="flex gap-2">
          {i.status === "pending" && (
            <button
              disabled={isUpdating}
              onClick={() =>
                onChangeStatus(
                  i.id,
                  "in_progress"
                )
              }
              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-medium rounded-lg transition-colors disabled:opacity-50"
            >
              {isUpdating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
              Démarrer
            </button>
          )}

          {i.status === "in_progress" && (
            <button
              disabled={isUpdating}
              onClick={() =>
                onChangeStatus(
                  i.id,
                  "completed"
                )
              }
              className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-700 text-xs font-medium rounded-lg transition-colors disabled:opacity-50"
            >
              {isUpdating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <CheckCheck className="w-3.5 h-3.5" />
              )}
              Marquer terminé
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default InterventionCard;