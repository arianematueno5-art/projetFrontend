import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";

import {
  ClipboardList,
  Clock,
  CheckCircle2,
  Star,
  Wrench,
  ArrowRight,
} from "lucide-react";

export default function Dashboard() {
  const { user, authFetch } = useAuth();
  const navigate = useNavigate();

  const [interventions, setInterventions] = useState([]);
  const isTech = user?.role === "TECHNICIAN";

  useEffect(() => {
    authFetch("/interventions")
      .then((r) => r.json())
      .then((d) => setInterventions(Array.isArray(d) ? d.slice(0, 3) : []))
      .catch(() => {});
  }, []);

  const stats = isTech
    ? [
        { label: "Missions", value: "0", icon: Wrench },
        { label: "En cours", value: "0", icon: Clock },
        { label: "Terminées", value: "0", icon: CheckCircle2 },
        { label: "Note", value: "—", icon: Star },
      ]
    : [
        { label: "Demandes", value: "0", icon: ClipboardList },
        { label: "En attente", value: "0", icon: Clock },
        { label: "Terminées", value: "0", icon: CheckCircle2 },
        { label: "Note", value: "—", icon: Star },
      ];

  return (
    <Layout activePage="dashboard">

      <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-100 p-6 lg:p-10">

        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-blue-900">
            Bonjour, {user?.firstName || "Utilisateur"}
          </h1>

          <p className="text-gray-500 mt-1">
            {isTech
              ? "Gérez vos missions efficacement"
              : "Trouvez un technicien en quelques clics"}
          </p>
        </div>

        {/* ================= STATS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">

          {stats.map((s, i) => {
            const Icon = s.icon;

            return (
              <div
                key={i}
                className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                  <Icon className="text-blue-600" />
                </div>

                <h2 className="text-2xl font-bold text-blue-900">
                  {s.value}
                </h2>

                <p className="text-gray-500 text-sm">{s.label}</p>
              </div>
            );
          })}

        </div>

        {/* ================= QUICK ACTION ================= */}
        {!isTech && (
          <div className="bg-blue-600 text-white rounded-3xl p-8 mb-10 relative overflow-hidden shadow-lg">

            <div className="absolute right-0 top-0 opacity-10">
              <Wrench size={200} />
            </div>

            <h2 className="text-2xl font-bold mb-2">
              Besoin d’un technicien ?
            </h2>

            <p className="text-blue-100 mb-6">
              Trouvez un expert qualifié près de chez vous
            </p>

            <button
              onClick={() => navigate("/services")}
              className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-blue-50 transition"
            >
              Rechercher
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* ================= INTERVENTIONS ================= */}
        <div className="bg-white border border-blue-100 rounded-3xl p-6 shadow-sm">

          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-blue-900">
              Interventions récentes
            </h2>

            <button
              onClick={() => navigate("/interventions")}
              className="text-blue-600 font-semibold hover:text-blue-700"
            >
              Voir tout →
            </button>
          </div>

          {interventions.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-500">
                Aucune intervention pour le moment
              </p>
            </div>
          ) : (
            <div className="space-y-3">

              {interventions.map((iv) => (
                <div
                  key={iv.id}
                  className="flex justify-between items-center p-4 border border-blue-50 rounded-2xl hover:bg-blue-50 transition"
                >
                  <div>
                    <p className="font-semibold text-blue-900">
                      {iv.title || iv.description}
                    </p>

                    <p className="text-sm text-gray-500">
                      {new Date(iv.createdAt).toLocaleDateString("fr-FR")}
                    </p>
                  </div>

                  <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-semibold">
                    {iv.status}
                  </span>
                </div>
              ))}

            </div>
          )}

        </div>

      </div>
    </Layout>
  );
}