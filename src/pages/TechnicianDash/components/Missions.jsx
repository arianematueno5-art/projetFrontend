// import React from "react";

export default function Missions({ interventions, onTerminer }) {
  return (
    <section>
      <h3 className="text-base font-semibold mb-3">Interventions en cours</h3>

      {interventions.length === 0 ? (
        <p className="text-sm text-gray-400">Aucune intervention en cours.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {interventions.map((intervention) => (
            <div
              key={intervention.id}
              className="bg-white border border-gray-200 rounded-lg px-5 py-4 flex justify-between items-center gap-4"
            >
              <div>
                <p className="font-medium text-sm">{intervention.description}</p>
                <p className="text-sm text-gray-500 mt-1">
                  Client : {intervention.particulier_nom}
                </p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-md">
                  En cours
                </span>
                <button
                  onClick={() => onTerminer(intervention.id)}
                  className="px-3 py-1.5 text-sm border border-gray-300 rounded-md hover:bg-gray-50 active:scale-95 transition"
                >
                  Terminer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
