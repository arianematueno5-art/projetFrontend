import { Calendar, Star, User } from "lucide-react";

const statusConfig = {
  pending: {
    label: "En attente",
    style: "bg-amber-50 text-amber-700 border-amber-200",
    accent: "border-l-amber-400",
  },
  in_progress: {
    label: "En cours",
    style: "bg-blue-50 text-blue-700 border-blue-200",
    accent: "border-l-blue-400",
  },
  completed: {
    label: "Terminé",
    style: "bg-emerald-50 text-emerald-700 border-emerald-200",
    accent: "border-l-emerald-400",
  },
  cancelled: {
    label: "Annulé",
    style: "bg-gray-100 text-gray-500 border-gray-200",
    accent: "border-l-gray-300",
  },
};

const RequestCard = ({ request, onClick }) => {
  const r = request;
  const cfg = statusConfig[r.status];

  const isDone = ["completed", "cancelled"].includes(r.status);

  return (
    <button
      onClick={onClick}
      className={`
        w-full text-left
        bg-white
        border border-violet-100
        border-l-4 ${cfg.accent}
        rounded-2xl p-5
        shadow-sm
        hover:shadow-md hover:bg-violet-50/30
        transition-all
        ${isDone ? "opacity-80" : ""}
      `}
    >

      {/* HEADER */}
      <div className="flex items-start justify-between gap-4">

        {/* TITLE */}
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-gray-900 truncate">
            {r.title}
          </h3>

          <p className="text-xs text-gray-500 mt-1">
            {r.category} •{" "}
            {new Date(r.createdAt).toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </p>
        </div>

        {/* STATUS BADGE */}
        <span
          className={`
            text-xs font-medium px-3 py-1 rounded-full border
            ${cfg.style}
          `}
        >
          {cfg.label}
        </span>
      </div>

      {/* FOOTER */}
      <div className="flex items-center gap-4 mt-4 text-xs">

        {/* TECHNICIAN */}
        <div className="flex items-center gap-1.5 text-gray-500">
          <User className="w-3.5 h-3.5" />

          {r.technician ? (
            <span className="text-gray-700 font-medium">
              {r.technician.name}
            </span>
          ) : (
            <span className="italic text-gray-400">
              Non assigné
            </span>
          )}
        </div>

        {/* DATE */}
        {r.scheduledAt && (
          <div className="flex items-center gap-1.5 text-gray-400">
            <Calendar className="w-3.5 h-3.5" />
            {new Date(r.scheduledAt).toLocaleDateString("fr-FR")}
          </div>
        )}

        {/* RATING */}
        {r.status === "completed" && r.rating && (
          <div className="flex items-center gap-1 ml-auto">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`
                  w-3.5 h-3.5
                  ${
                    i < r.rating
                      ? "fill-amber-400 text-amber-400"
                      : "text-gray-300"
                  }
                `}
              />
            ))}
          </div>
        )}

        {/* CTA */}
        {r.status === "completed" && !r.rating && (
          <span className="ml-auto text-xs font-medium text-violet-600 hover:text-violet-700">
            Laisser un avis →
          </span>
        )}

      </div>
    </button>
  );
};

export default RequestCard;