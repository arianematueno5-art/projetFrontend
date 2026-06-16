import  { useEffect, useState } from "react";
import axios from "axios";
import Stats from "./components/Stats";
import PendingList from "./components/PendingList";
import Missions from "./components/Missions";

const API_URL = "http://localhost:3001/api";

export default function TechnicienDashboard() {
  const [technicien, setTechnicien] = useState(null);
  const [stats, setStats] = useState({
    enAttente: 0,
    enCours: 0,
    terminees: 0,
    noteMoyenne: 0,
  });
  const [demandesEnAttente, setDemandesEnAttente] = useState([]);
  const [interventionsEnCours, setInterventionsEnCours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("token");
  const config = { headers: { Authorization: `Bearer ${token}` } };

  useEffect(() => {
    chargerDonnees();
  }, []);

  const chargerDonnees = async () => {
    try {
      setLoading(true);

      const profilRes = await axios.get(`${API_URL}/technicians/me`, config);
      setTechnicien(profilRes.data);

      const statsRes = await axios.get(`${API_URL}/technicians/me/stats`, config);
      setStats(statsRes.data);

      const demandesRes = await axios.get(
        `${API_URL}/requests?statut=en_attente`,
        config
      );
      setDemandesEnAttente(demandesRes.data);

      const interventionsRes = await axios.get(
        `${API_URL}/requests?statut=en_cours`,
        config
      );
      setInterventionsEnCours(interventionsRes.data);

      setError(null);
    } catch (err) {
      console.error("Erreur lors du chargement du tableau de bord :", err);
      setError("Impossible de charger les données du tableau de bord.");
    } finally {
      setLoading(false);
    }
  };

  const accepterDemande = async (id) => {
    try {
      await axios.put(
        `${API_URL}/requests/${id}/status`,
        { statut: "acceptee" },
        config
      );
      chargerDonnees();
    } catch (err) {
      console.error("Erreur lors de l'acceptation :", err);
      alert("Une erreur est survenue lors de l'acceptation de la demande.");
    }
  };

  const refuserDemande = async (id) => {
    try {
      await axios.put(
        `${API_URL}/requests/${id}/status`,
        { statut: "refusee" },
        config
      );
      chargerDonnees();
    } catch (err) {
      console.error("Erreur lors du refus :", err);
      alert("Une erreur est survenue lors du refus de la demande.");
    }
  };

  const terminerIntervention = async (id) => {
    try {
      await axios.put(
        `${API_URL}/requests/${id}/status`,
        { statut: "terminee" },
        config
      );
      chargerDonnees();
    } catch (err) {
      console.error("Erreur lors de la finalisation :", err);
      alert("Une erreur est survenue lors de la mise à jour de l'intervention.");
    }
  };

  if (loading) {
    return (
      <p className="text-center text-gray-500 mt-12">
        Chargement du tableau de bord...
      </p>
    );
  }

  if (error) {
    return <p className="text-center text-red-600 mt-12">{error}</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* En-tête */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold">Tableau de bord technicien</h2>
          <p className="text-sm text-gray-500 mt-1">
            Bienvenue, {technicien?.prenom} {technicien?.nom} —{" "}
            {technicien?.specialite}
          </p>
        </div>
        <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold">
          {technicien?.prenom?.[0]}
          {technicien?.nom?.[0]}
        </div>
      </div>

      <Stats stats={stats} />

      <PendingList
        demandes={demandesEnAttente}
        onAccepter={accepterDemande}
        onRefuser={refuserDemande}
      />

      <Missions
        interventions={interventionsEnCours}
        onTerminer={terminerIntervention}
      />
    </div>
  );
}
