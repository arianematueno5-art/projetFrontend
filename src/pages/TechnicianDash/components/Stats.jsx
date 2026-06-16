// import React from "react";

export default function Stats({ stats }) {
  const items = [
    { label: "Demandes en attente", value: stats.enAttente },
    { label: "Interventions en cours", value: stats.enCours },
    { label: "Terminées ce mois", value: stats.terminees },
    { label: "Note moyenne", value: `${stats.noteMoyenne} / 5` },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
      {items.map((item) => (
        <div key={item.label} className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-500 mb-1">{item.label}</p>
          <p className="text-2xl font-semibold">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
