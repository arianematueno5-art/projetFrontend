import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";
import { technicianApi } from "../services/api";
import { motion } from "framer-motion";
import {
  Wrench,
  Clock,
  CheckCircle2,
  AlertCircle,
  MapPin,
  DollarSign,
  Briefcase,
  User,
  Calendar,
} from "lucide-react";

export default function DashboardTechnician() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [interventions, setInterventions] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // States for Profile Update Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hourlyRate, setHourlyRate] = useState("");
  const [availability, setAvailability] = useState(true);
  const [address, setAddress] = useState("");
  const [updating, setUpdating] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [statsData, interventionsData, applicationsData] = await Promise.all([
        technicianApi.getDashboard(),
        technicianApi.getInterventions(),
        technicianApi.getApplications(),
      ]);

      setStats(statsData.stats);
      setHourlyRate(statsData.technician.hourlyRate || "");
      setAvailability(statsData.technician.availability);
      setAddress(statsData.technician.address || "");
      
      setInterventions(Array.isArray(interventionsData) ? interventionsData : []);
      setApplications(Array.isArray(applicationsData) ? applicationsData : []);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Impossible de charger les données du tableau de bord.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      await technicianApi.updateProfile({
        hourlyRate: Number(hourlyRate),
        availability,
        address,
      });
      setIsModalOpen(false);
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la mise à jour du profil.");
    } finally {
      setUpdating(false);
    }
  };

  const statCards = [
    { label: "Missions assignées", value: stats?.totalMissions ?? 0, icon: Briefcase, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "En cours", value: stats?.inProgress ?? 0, icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Missions terminées", value: stats?.completed ?? 0, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Candidatures en attente", value: stats?.pendingApplications ?? 0, icon: AlertCircle, color: "text-indigo-600", bg: "bg-indigo-50" },
  ];

  return (
    <Layout activePage="dashboard">
      <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-100 p-6 lg:p-10">
        
        {/* HEADER */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-blue-900 flex items-center gap-3">
              Bonjour, {user?.firstName || "Technicien"}
              <span className="text-xs px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 font-semibold uppercase tracking-wider">
                Technicien
              </span>
            </h1>
            <p className="text-gray-500 mt-1">Gérez vos interventions, candidatures et tarifs en temps réel</p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-md transition-all hover:-translate-y-0.5"
          >
            Modifier mon profil
          </button>
        </div>

        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl flex items-center gap-2">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
            <p className="text-gray-500">Chargement de votre espace...</p>
          </div>
        ) : (
          <>
            {/* STATS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {statCards.map((s, idx) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -4, boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.1)" }}
                    className="bg-white border border-blue-50 rounded-2xl p-6 shadow-sm transition-all"
                  >
                    <div className={`w-12 h-12 rounded-xl ${s.bg} flex items-center justify-center mb-4`}>
                      <Icon className={s.color} size={24} />
                    </div>
                    <h2 className="text-3xl font-extrabold text-blue-950">{s.value}</h2>
                    <p className="text-gray-500 text-sm mt-1">{s.label}</p>
                  </motion.div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* INTERVENTIONS ASSIGNEES */}
              <div className="lg:col-span-2 bg-white border border-blue-50 rounded-3xl p-6 shadow-sm">
                <h2 className="text-xl font-bold text-blue-900 mb-6 flex items-center gap-2">
                  <Wrench size={22} className="text-blue-600" />
                  Missions assignées
                </h2>

                {interventions.length === 0 ? (
                  <div className="text-center py-12 border border-dashed border-gray-200 rounded-2xl bg-gray-50">
                    <Briefcase className="mx-auto text-gray-300 mb-3" size={40} />
                    <p className="text-gray-500 font-medium">Aucune mission assignée</p>
                    <p className="text-gray-400 text-sm mt-1">Vous n'avez pas encore d'intervention active.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {interventions.map((iv) => (
                      <div
                        key={iv.id}
                        className="p-5 border border-blue-50 rounded-2xl hover:bg-blue-50/50 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                              {iv.category?.description || "Intervention"}
                            </span>
                            <span className="text-xs text-gray-400 flex items-center gap-1">
                              <Calendar size={12} />
                              {new Date(iv.date).toLocaleDateString("fr-FR")}
                            </span>
                          </div>
                          <p className="font-semibold text-blue-950 mt-2 text-lg">
                            {iv.description}
                          </p>
                          <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                            <User size={14} />
                            Client: {iv.particulier?.user?.firstName} {iv.particulier?.user?.lastName}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
                          <span className={`text-xs px-3 py-1.5 rounded-full font-bold uppercase tracking-wider ${
                            iv.status === "COMPLETED" ? "bg-emerald-100 text-emerald-800" :
                            iv.status === "IN_PROGRESS" ? "bg-amber-100 text-amber-800" :
                            "bg-blue-100 text-blue-800"
                          }`}>
                            {iv.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* CANDIDATURES */}
              <div className="bg-white border border-blue-50 rounded-3xl p-6 shadow-sm">
                <h2 className="text-xl font-bold text-blue-900 mb-6 flex items-center gap-2">
                  <Clock size={22} className="text-blue-600" />
                  Mes candidatures
                </h2>

                {applications.length === 0 ? (
                  <div className="text-center py-12 border border-dashed border-gray-200 rounded-2xl bg-gray-50">
                    <Clock className="mx-auto text-gray-300 mb-3" size={40} />
                    <p className="text-gray-500 font-medium">Aucune candidature</p>
                    <p className="text-gray-400 text-sm mt-1">Vos réponses aux demandes apparaîtront ici.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {applications.map((app) => (
                      <div
                        key={app.id}
                        className="p-4 border border-blue-50 rounded-xl hover:bg-blue-50/30 transition-all"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <span className={`text-xs px-2 py-0.5 rounded font-bold uppercase ${
                            app.status === "ACCEPTED" ? "bg-emerald-100 text-emerald-800" :
                            app.status === "REJECTED" ? "bg-red-100 text-red-800" :
                            "bg-gray-100 text-gray-800"
                          }`}>
                            {app.status}
                          </span>
                          <span className="text-xs text-gray-400">
                            {new Date(app.date).toLocaleDateString("fr-FR")}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-blue-950 line-clamp-2">
                          {app.interventionRequest?.description}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Catégorie: {app.interventionRequest?.category?.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* PROFILE UPDATE MODAL */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/55 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative"
            >
              <h3 className="text-2xl font-bold text-blue-950 mb-6">Mettre à jour mon profil</h3>
              
              <form onSubmit={handleUpdateProfile} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
                    <DollarSign size={16} /> Tarif horaire (€/h)
                  </label>
                  <input
                    type="number"
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    placeholder="Ex: 45"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
                    <MapPin size={16} /> Adresse professionnelle
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    placeholder="123 Rue de la République, Paris"
                  />
                </div>

                <div>
                  <span className="block text-sm font-semibold text-gray-700 mb-2">Disponibilité</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={availability}
                      onChange={(e) => setAvailability(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    <span className="ml-3 text-sm font-medium text-gray-700">
                      {availability ? "Disponible pour de nouvelles missions" : "Indisponible actuellement"}
                    </span>
                  </label>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-3 border border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-50 transition-all"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    disabled={updating}
                    className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-xl shadow-md transition-all"
                  >
                    {updating ? "Enregistrement..." : "Enregistrer"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}

      </div>
    </Layout>
  );
}
