import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";

const SPECIALTIES = [
  "Tous",
  "Électricien",
  "Plombier",
  "Climaticien",
  "Serrurier",
  "Informaticien",
  "Électroménager",
  "Peintre",
  "Jardinier",
];

export default function SearchPage({ onNavigate }) {
  const { authFetch } = useAuth();

  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("Tous");
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [requestModal, setRequestModal] = useState(false);

  const [reqForm, setReqForm] = useState({
    title: "",
    description: "",
    address: "",
    scheduledAt: "",
  });

  const [reqMsg, setReqMsg] = useState("");

  useEffect(() => {
    fetchTech();
  }, [specialty]);

  const fetchTech = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (specialty !== "Tous") params.set("specialty", specialty);
      if (query) params.set("search", query);

      const res = await authFetch(`/users/technicians?${params}`);
      const data = await res.json();

      setTechnicians(Array.isArray(data) ? data : data.technicians || []);
    } catch {
      setTechnicians([]);
    }
    setLoading(false);
  };

  const sendRequest = async () => {
    if (!selected) return;

    try {
      const res = await authFetch("/interventions", {
        method: "POST",
        body: JSON.stringify({
          ...reqForm,
          technicianId: selected.id,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setReqMsg("Demande envoyée avec succès !");
        setTimeout(() => {
          setRequestModal(false);
          setReqMsg("");
          onNavigate("interventions");
        }, 1500);
      } else {
        setReqMsg(data.message || "Erreur lors de l'envoi");
      }
    } catch {
      setReqMsg("Erreur réseau");
    }
  };

  return (
    <Layout onNavigate={onNavigate} activePage="search">
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-6 md:p-10">

        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-blue-900">
            Trouver un technicien
          </h1>
          <p className="text-gray-500 mt-2">
            Recherchez parmi nos experts qualifiés
          </p>
        </div>

        {/* SEARCH BAR */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchTech()}
            placeholder="Nom, spécialité..."
            className="flex-1 px-4 py-3 rounded-xl border border-blue-200 focus:ring-2 focus:ring-blue-400 outline-none shadow-sm"
          />

          <button
            onClick={fetchTech}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            Rechercher
          </button>
        </div>

        {/* FILTERS */}
        <div className="flex flex-wrap gap-2 mb-8">
          {SPECIALTIES.map((s) => (
            <button
              key={s}
              onClick={() => setSpecialty(s)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition border
                ${
                  specialty === s
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-blue-600 border-blue-200 hover:bg-blue-50"
                }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* CONTENT */}
        {loading ? (
          <p className="text-center text-blue-500 py-10">
            Chargement...
          </p>
        ) : technicians.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-blue-200 rounded-xl bg-white">
            <p className="text-gray-500">Aucun technicien trouvé</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {technicians.map((tech) => (
              <TechCard
                key={tech.id}
                tech={tech}
                onRequest={() => {
                  setSelected(tech);
                  setRequestModal(true);
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* MODAL */}
      {requestModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6">

            <h2 className="text-xl font-bold text-blue-900">
              Demande d'intervention
            </h2>

            <p className="text-sm text-gray-500 mb-4">
              Pour {selected?.firstName} {selected?.lastName}
            </p>

            {reqMsg && (
              <div className="mb-3 text-sm text-blue-700 bg-blue-50 p-2 rounded-lg">
                {reqMsg}
              </div>
            )}

            <div className="space-y-3">
              <Input
                label="Titre"
                value={reqForm.title}
                onChange={(v) =>
                  setReqForm((f) => ({ ...f, title: v }))
                }
              />

              <Textarea
                label="Description"
                value={reqForm.description}
                onChange={(v) =>
                  setReqForm((f) => ({ ...f, description: v }))
                }
              />

              <Input
                label="Adresse"
                value={reqForm.address}
                onChange={(v) =>
                  setReqForm((f) => ({ ...f, address: v }))
                }
              />

              <Input
                label="Date"
                type="datetime-local"
                value={reqForm.scheduledAt}
                onChange={(v) =>
                  setReqForm((f) => ({ ...f, scheduledAt: v }))
                }
              />
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setRequestModal(false)}
                className="flex-1 border rounded-xl py-2 text-gray-600 hover:bg-gray-100"
              >
                Annuler
              </button>

              <button
                onClick={sendRequest}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-2 font-semibold"
              >
                Envoyer
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}

/* ================= TECH CARD ================= */

function TechCard({ tech, onRequest }) {
  const stars = tech.rating
    ? "⭐".repeat(Math.round(tech.rating))
    : "Nouveau";

  return (
    <div className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          {tech.firstName?.[0] || "T"}
        </div>

        <div>
          <h3 className="font-semibold text-blue-900">
            {tech.firstName} {tech.lastName}
          </h3>
          <p className="text-sm text-blue-600 font-medium">
            {tech.specialty}
          </p>
        </div>
      </div>

      <div className="flex justify-between text-sm mb-4">
        <span className="text-gray-500">{stars}</span>
        <span className="text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
          Disponible
        </span>
      </div>

      <button
        onClick={onRequest}
        className="w-full bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-600 hover:text-white py-2 rounded-xl font-semibold transition"
      >
        Demander une intervention
      </button>
    </div>
  );
}

/* ================= INPUTS ================= */

function Input({ label, value, onChange, type = "text" }) {
  return (
    <div>
      <label className="text-xs font-semibold text-gray-500 uppercase">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full mt-1 px-3 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
      />
    </div>
  );
}

function Textarea({ label, value, onChange }) {
  return (
    <div>
      <label className="text-xs font-semibold text-gray-500 uppercase">
        {label}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        className="w-full mt-1 px-3 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
      />
    </div>
  );
}