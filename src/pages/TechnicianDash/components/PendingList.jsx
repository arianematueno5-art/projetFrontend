// import React from "react";

export default function PendingList({ demandes, onAccepter, onRefuser }) {
  return (
    <section className="mb-8">
      <h3 className="text-base font-semibold mb-3">Demandes d'intervention</h3>

      {demandes.length === 0 ? (
        <p className="text-sm text-gray-400">Aucune demande en attente.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {demandes.map((demande) => (
            <div
              key={demande.id}
              className="bg-white border border-gray-200 rounded-lg px-5 py-4 flex justify-between items-center gap-4"
            >
              <div>
                <p className="font-medium text-sm">{demande.description}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {demande.adresse} — {demande.date_intervention}
                </p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => onAccepter(demande.id)}
                  className="px-3 py-1.5 text-sm border border-gray-300 rounded-md hover:bg-gray-50 active:scale-95 transition"
                >
                  Accepter
                </button>
                <button
                  onClick={() => onRefuser(demande.id)}
                  className="px-3 py-1.5 text-sm border border-gray-300 rounded-md hover:bg-gray-50 active:scale-95 transition"
                >
                  Refuser
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
