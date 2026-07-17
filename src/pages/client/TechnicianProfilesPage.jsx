import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Loader2, User, Star, Search, MapPin, Phone,
  Mail, Wrench, ChevronRight, ArrowLeft, Award, Clock,
} from "lucide-react";
import { getTechnicians } from "../../api/client.api";

export default function TechnicianProfilesPage() {
  const navigate = useNavigate();
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedTech, setSelectedTech] = useState(null);

  useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      try {
        const data = await getTechnicians();
        if (mounted) setTechnicians(data);
      } catch (err) {
        console.error(err);
        if (mounted) setError("Impossible de charger les techniciens.");
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchData();
    return () => { mounted = false; };
  }, []);

  const filtered = technicians.filter((t) => {
    const q = search.toLowerCase();
    return (
      (t.name || "").toLowerCase().includes(q) ||
      (t.email || "").toLowerCase().includes(q) ||
      (t.speciality || "").toLowerCase().includes(q) ||
      (t.address || "").toLowerCase().includes(q)
    );
  });

  const initials = (name) =>
    (name || "?")
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

  // ── MODAL profil détaillé ──
  if (selectedTech) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-violet-50 to-white p-6">
        <button
          onClick={() => setSelectedTech(null)}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-6 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour à la liste
        </button>

        <div className="max-w-2xl mx-auto">
          {/* Header Card */}
          <div className="bg-white border border-violet-100 rounded-3xl shadow-sm p-8 mb-6">
            <div className="flex items-center gap-5 mb-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shrink-0 shadow-lg shadow-violet-200">
                {initials(selectedTech.name)}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h1 className="text-2xl font-bold text-gray-900">{selectedTech.name || "Technicien"}</h1>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-bold border ${
                    selectedTech.availability !== false
                      ? "bg-green-50 text-green-700 border-green-200"
                      : "bg-gray-100 text-gray-400 border-gray-200"
                  }`}>
                    {selectedTech.availability !== false ? "✓ Disponible" : "Indisponible"}
                  </span>
                </div>
                <p className="text-violet-600 font-semibold flex items-center gap-1.5 mb-2">
                  <Award className="w-4 h-4" />
                  {selectedTech.specialty || selectedTech.speciality || "Technicien qualifié"}
                </p>
                {/* Compétences */}
                {selectedTech.skills?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {selectedTech.skills.map((skill) => (
                      <span key={skill} className="text-xs px-2.5 py-1 rounded-full bg-violet-100 text-violet-700 border border-violet-200 font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-violet-50 rounded-2xl p-4 text-center">
                <Wrench className="w-5 h-5 text-violet-600 mx-auto mb-2" />
                <p className="text-lg font-bold text-gray-900">—</p>
                <p className="text-xs text-gray-500">Interventions</p>
              </div>
              <div className="bg-amber-50 rounded-2xl p-4 text-center">
                <Star className="w-5 h-5 text-amber-500 mx-auto mb-2" />
                <p className="text-lg font-bold text-gray-900">—</p>
                <p className="text-xs text-gray-500">Note moyenne</p>
              </div>
              <div className="bg-green-50 rounded-2xl p-4 text-center">
                <Clock className="w-5 h-5 text-green-600 mx-auto mb-2" />
                <p className="text-lg font-bold text-gray-900">—</p>
                <p className="text-xs text-gray-500">Expérience</p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Coordonnées</h3>
              {selectedTech.email && (
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Mail className="w-4 h-4 text-violet-500" />
                  <span className="text-sm text-gray-700">{selectedTech.email}</span>
                </div>
              )}
              {selectedTech.phone && (
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Phone className="w-4 h-4 text-violet-500" />
                  <span className="text-sm text-gray-700">{selectedTech.phone}</span>
                </div>
              )}
              {(selectedTech.address || selectedTech.speciality) && (
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <MapPin className="w-4 h-4 text-violet-500" />
                  <span className="text-sm text-gray-700">{selectedTech.address || selectedTech.speciality}</span>
                </div>
              )}
            </div>
          </div>

          {/* Action */}
          <button
            onClick={() => navigate("/client/contact", { state: { technician: selectedTech } })}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-semibold shadow-lg shadow-violet-200 transition hover:scale-[1.01] flex items-center justify-center gap-2"
          >
            <Mail className="w-5 h-5" />
            Contacter ce technicien
          </button>
        </div>
      </div>
    );
  }

  // ── LISTE DES TECHNICIENS ──
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-violet-50 to-white p-6">

      {/* BACK */}
      <button
        onClick={() => navigate("/client")}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-6 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Retour
      </button>

      <div className="max-w-3xl mx-auto">
        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Profils des techniciens
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Consultez les profils des techniciens disponibles et trouvez l'expert qu'il vous faut.
          </p>
        </div>

        {/* SEARCH */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par nom, email ou spécialité..."
            className="w-full pl-11 pr-4 py-3 text-sm rounded-2xl border border-violet-100 bg-white text-gray-900 placeholder:text-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-violet-300 transition"
          />
        </div>

        {/* CONTENT */}
        {loading ? (
          <div className="flex justify-center py-24">
            <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-2xl p-6 text-center">
            <p>{error}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white border border-violet-100 rounded-3xl text-center py-20 shadow-sm">
            <User className="w-12 h-12 mx-auto text-violet-300 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900">Aucun technicien trouvé</h3>
            <p className="text-gray-400 mt-2 text-sm">
              {search ? "Essayez un autre terme de recherche." : "Aucun technicien n'est disponible pour le moment."}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((tech) => (
              <button
                key={tech.id}
                onClick={() => setSelectedTech(tech)}
                className="w-full text-left bg-white border border-violet-100 rounded-2xl p-5 hover:shadow-md hover:border-violet-200 transition-all group"
              >
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm">
                    {initials(tech.name)}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="text-sm font-semibold text-gray-900 truncate">
                        {tech.name || "Technicien"}
                      </h3>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                        tech.availability !== false
                          ? "bg-green-50 text-green-700 border-green-200"
                          : "bg-gray-100 text-gray-400 border-gray-200"
                      }`}>
                        {tech.availability !== false ? "Disponible" : "Indisponible"}
                      </span>
                    </div>

                    {/* Spécialité principale */}
                    {(tech.specialty || tech.speciality) && (
                      <p className="text-xs font-semibold text-violet-600 flex items-center gap-1 mb-1.5">
                        <Wrench className="w-3 h-3" />
                        {tech.specialty || tech.speciality}
                      </p>
                    )}

                    {/* Compétences / skills */}
                    {tech.skills?.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {tech.skills.slice(0, 3).map((skill) => (
                          <span key={skill} className="text-[10px] px-2 py-0.5 rounded-full bg-violet-50 text-violet-700 border border-violet-100 font-medium">
                            {skill}
                          </span>
                        ))}
                        {tech.skills.length > 3 && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-50 text-gray-400 border border-gray-100">
                            +{tech.skills.length - 3}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Email si pas de skills */}
                    {(!tech.skills || tech.skills.length === 0) && tech.email && (
                      <span className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                        <Mail className="w-3 h-3" />
                        <span className="truncate">{tech.email}</span>
                      </span>
                    )}
                  </div>

                  {/* Arrow */}
                  <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-violet-500 transition shrink-0" />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
