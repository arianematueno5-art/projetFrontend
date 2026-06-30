import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";
import { adminApi } from "../services/api";
import { motion } from "framer-motion";
import {
  Users as UsersIcon,
  Shield,
  Briefcase,
  AlertCircle,
  Clock,
  CheckCircle,
  Trash2,
  Edit2,
  Calendar,
  XCircle,
} from "lucide-react";

export default function DashboardAdmin() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [interventions, setInterventions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("users"); // 'users', 'technicians', 'interventions'

  const fetchData = async () => {
    try {
      setLoading(true);
      const [statsData, usersData, techniciansData, interventionsData] = await Promise.all([
        adminApi.getDashboard(),
        adminApi.getUsers(),
        adminApi.getTechnicians(),
        adminApi.getInterventions(),
      ]);

      setStats(statsData);
      setUsers(Array.isArray(usersData) ? usersData : []);
      setTechnicians(Array.isArray(techniciansData) ? techniciansData : []);
      setInterventions(Array.isArray(interventionsData) ? interventionsData : []);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Impossible de charger les données administrateur.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChangeRole = async (userId, newRole) => {
    try {
      await adminApi.changeUserRole(userId, newRole);
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la modification du rôle.");
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur ?")) return;
    try {
      await adminApi.deleteUser(userId);
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la suppression de l'utilisateur.");
    }
  };

  const handleChangeTechStatus = async (techId, newStatus) => {
    try {
      await adminApi.changeTechnicianStatus(techId, newStatus);
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Erreur lors du changement de statut.");
    }
  };

  const statCards = [
    { label: "Utilisateurs", value: stats?.totalUsers ?? 0, icon: UsersIcon, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Techniciens", value: `${stats?.validatedTechnicians ?? 0} (${stats?.pendingTechnicians ?? 0} en attente)`, icon: Shield, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Interventions actives", value: stats?.activeInterventions ?? 0, icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Support ouvert", value: stats?.openSupports ?? 0, icon: AlertCircle, color: "text-red-600", bg: "bg-red-50" },
  ];

  return (
    <Layout activePage="dashboard">
      <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-100 p-6 lg:p-10">
        
        {/* HEADER */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-blue-900 flex items-center gap-3">
              Bonjour, {user?.firstName || "Administrateur"}
              <span className="text-xs px-2.5 py-1 rounded-full bg-red-100 text-red-800 font-semibold uppercase tracking-wider">
                Administrateur
              </span>
            </h1>
            <p className="text-gray-500 mt-1">Supervision de la plateforme, gestion des rôles, et validation des profils</p>
          </div>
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
            <p className="text-gray-500">Chargement de la console d'administration...</p>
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
                    whileHover={{ y: -4 }}
                    className="bg-white border border-blue-50 rounded-2xl p-6 shadow-sm"
                  >
                    <div className={`w-12 h-12 rounded-xl ${s.bg} flex items-center justify-center mb-4`}>
                      <Icon className={s.color} size={24} />
                    </div>
                    <h2 className="text-2xl font-bold text-blue-950">{s.value}</h2>
                    <p className="text-gray-500 text-sm mt-1">{s.label}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* TAB SELECTOR */}
            <div className="flex gap-4 border-b border-gray-200 mb-8 overflow-x-auto pb-1">
              <button
                onClick={() => setActiveTab("users")}
                className={`pb-4 px-4 font-semibold text-sm transition-all whitespace-nowrap ${
                  activeTab === "users" ? "border-b-2 border-blue-600 text-blue-600 font-bold" : "text-gray-400 hover:text-gray-600"
                }`}
              >
                Utilisateurs ({users.length})
              </button>
              <button
                onClick={() => setActiveTab("technicians")}
                className={`pb-4 px-4 font-semibold text-sm transition-all whitespace-nowrap ${
                  activeTab === "technicians" ? "border-b-2 border-blue-600 text-blue-600 font-bold" : "text-gray-400 hover:text-gray-600"
                }`}
              >
                Techniciens ({technicians.length})
              </button>
              <button
                onClick={() => setActiveTab("interventions")}
                className={`pb-4 px-4 font-semibold text-sm transition-all whitespace-nowrap ${
                  activeTab === "interventions" ? "border-b-2 border-blue-600 text-blue-600 font-bold" : "text-gray-400 hover:text-gray-600"
                }`}
              >
                Interventions ({interventions.length})
              </button>
            </div>

            {/* PANELS */}
            <div className="bg-white border border-blue-50 rounded-3xl p-6 shadow-sm overflow-x-auto">
              
              {/* USERS MANAGEMENT */}
              {activeTab === "users" && (
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="border-b border-gray-150 text-gray-500 text-sm">
                      <th className="py-3">Nom</th>
                      <th className="py-3">Email</th>
                      <th className="py-3">Vérifié</th>
                      <th className="py-3">Rôle</th>
                      <th className="py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id} className="border-b border-blue-50 hover:bg-blue-50/20 transition-all">
                        <td className="py-4 font-medium text-blue-950">{u.firstName} {u.lastName}</td>
                        <td className="py-4 text-gray-600">{u.email}</td>
                        <td className="py-4">
                          <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-bold uppercase ${
                            u.isVerified ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"
                          }`}>
                            {u.isVerified ? <CheckCircle size={12} /> : <XCircle size={12} />}
                            {u.isVerified ? "Oui" : "Non"}
                          </span>
                        </td>
                        <td className="py-4">
                          <select
                            value={u.role}
                            onChange={(e) => handleChangeRole(u.id, e.target.value)}
                            disabled={u.id === user?.id}
                            className="bg-blue-50/50 border border-blue-100 rounded-xl px-3 py-1.5 text-sm font-semibold text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                          >
                            <option value="PARTICULIER">Particulier</option>
                            <option value="TECHNICIAN">Technicien</option>
                            <option value="ADMINISTRATOR">Administrateur</option>
                          </select>
                        </td>
                        <td className="py-4 text-right">
                          <button
                            onClick={() => handleDeleteUser(u.id)}
                            disabled={u.id === user?.id}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-all disabled:opacity-30"
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {/* TECHNICIANS APPROVAL */}
              {activeTab === "technicians" && (
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="border-b border-gray-150 text-gray-500 text-sm">
                      <th className="py-3">Technicien</th>
                      <th className="py-3">Adresse</th>
                      <th className="py-3">Tarif (€/h)</th>
                      <th className="py-3">Statut</th>
                      <th className="py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {technicians.map((t) => (
                      <tr key={t.id} className="border-b border-blue-50 hover:bg-blue-50/20 transition-all">
                        <td className="py-4">
                          <div className="font-medium text-blue-950">{t.user?.firstName} {t.user?.lastName}</div>
                          <div className="text-xs text-gray-400">{t.user?.email}</div>
                        </td>
                        <td className="py-4 text-gray-600">{t.address || "Non renseigné"}</td>
                        <td className="py-4 font-semibold text-blue-950">{t.hourlyRate} €</td>
                        <td className="py-4">
                          <span className={`text-xs px-2.5 py-1.5 rounded-full font-bold uppercase ${
                            t.status === "VALIDATED" ? "bg-emerald-100 text-emerald-800" :
                            t.status === "PENDING" ? "bg-amber-100 text-amber-800 animate-pulse" :
                            "bg-red-100 text-red-800"
                          }`}>
                            {t.status}
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          <div className="flex justify-end gap-2">
                            {t.status !== "VALIDATED" && (
                              <button
                                onClick={() => handleChangeTechStatus(t.id, "VALIDATED")}
                                className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow transition-all"
                              >
                                Valider
                              </button>
                            )}
                            {t.status !== "SUSPENDED" && (
                              <button
                                onClick={() => handleChangeTechStatus(t.id, "SUSPENDED")}
                                className="px-3.5 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-semibold shadow transition-all"
                              >
                                Suspendre
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {/* ALL INTERVENTIONS */}
              {activeTab === "interventions" && (
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="border-b border-gray-150 text-gray-500 text-sm">
                      <th className="py-3">Date / Catégorie</th>
                      <th className="py-3">Description</th>
                      <th className="py-3">Client</th>
                      <th className="py-3">Technicien</th>
                      <th className="py-3">Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {interventions.map((iv) => (
                      <tr key={iv.id} className="border-b border-blue-50 hover:bg-blue-50/20 transition-all">
                        <td className="py-4">
                          <div className="text-xs text-gray-400 flex items-center gap-1">
                            <Calendar size={12} />
                            {new Date(iv.date).toLocaleDateString("fr-FR")}
                          </div>
                          <div className="font-semibold text-blue-900 mt-1">{iv.category?.description}</div>
                        </td>
                        <td className="py-4 text-gray-600 max-w-[250px] truncate">{iv.description}</td>
                        <td className="py-4">
                          <div className="font-medium text-blue-950">{iv.particulier?.user?.firstName} {iv.particulier?.user?.lastName}</div>
                        </td>
                        <td className="py-4 text-gray-600">
                          {iv.technician ? `${iv.technician.user?.firstName} ${iv.technician.user?.lastName}` : "Non assigné"}
                        </td>
                        <td className="py-4">
                          <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase ${
                            iv.status === "COMPLETED" ? "bg-emerald-100 text-emerald-800" :
                            iv.status === "IN_PROGRESS" ? "bg-amber-100 text-amber-800" :
                            iv.status === "CANCELLED" ? "bg-red-100 text-red-800" :
                            "bg-blue-100 text-blue-800"
                          }`}>
                            {iv.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

            </div>
          </>
        )}

      </div>
    </Layout>
  );
}
