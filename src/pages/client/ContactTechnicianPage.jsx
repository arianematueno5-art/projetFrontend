import { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft, Loader2, Send, User, Mail, Phone,
  MessageSquare, AlertCircle, ChevronDown, RefreshCw,
  Wrench
} from "lucide-react";
import {
  getTechnicians,
  getMyRequests,
  getMessages,
  sendMessage,
} from "../../api/client.api";
import { useAuth } from "../../context/AuthContext";

// Helpers de formatage utilitaires
const displayName = (person) => {
  if (!person) return "?";
  if (person.name) return person.name;
  const parts = [person.firstName, person.lastName].filter(Boolean);
  return parts.length ? parts.join(" ") : person.email || "Technicien";
};

const initials = (person) => {
  return displayName(person)
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

export default function ContactTechnicianPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const preselected = location.state?.technician || null;

  // Données globales
  const [technicians, setTechnicians] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  // Sélections actives
  const [selectedTech, setSelectedTech] = useState(preselected);
  const [selectedRequest, setSelectedRequest] = useState(null);

  // Fil de discussion
  const [messages, setMessages] = useState([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [messagesError, setMessagesError] = useState("");

  // Envoi de message
  const [messageText, setMessageText] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");

  const pollRef = useRef(null);
  const activeRequestRef = useRef(null);
  const threadEndRef = useRef(null);

  // Synchronisation de la requête active pour sécuriser le polling
  useEffect(() => {
    activeRequestRef.current = selectedRequest?.id || null;
  }, [selectedRequest]);

  // Chargement initial des données
  useEffect(() => {
    let mounted = true;
    
    const fetchData = async () => {
      setLoading(true);
      setLoadError("");
      try {
        // Exécution en parallèle. getTechnicians gère désormais ses propres erreurs (comme la 404)
        const [techList, reqList] = await Promise.all([
          getTechnicians(),
          getMyRequests(),
        ]);
        
        if (!mounted) return;

        setTechnicians(techList);
        setRequests(reqList);

        if (preselected && reqList.length > 0) {
          const matching = reqList.find((r) => r.technician?.id === preselected.id);
          if (matching) setSelectedRequest(matching);
        }
      } catch (err) {
        console.error(err);
        if (mounted) {
          setLoadError(
            err?.response?.data?.message ||
            "Impossible de récupérer vos dossiers d'intervention. Veuillez réessayer."
          );
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchData();
    return () => { mounted = false; };
  }, [preselected]);

  // Récupération des messages
  const loadMessages = useCallback(async (requestId, { silent } = {}) => {
    if (!requestId) return;
    if (!silent) setMessagesLoading(true);
    setMessagesError("");
    
    try {
      const data = await getMessages(requestId);
      if (activeRequestRef.current === requestId) {
        const list = Array.isArray(data) ? data : (data?.data || []);
        setMessages(list);
      }
    } catch (err) {
      console.error(err);
      if (!silent) {
        setMessagesError(
          err?.response?.data?.message || "Impossible de charger l'historique des messages."
        );
      }
    } finally {
      if (!silent) setMessagesLoading(false);
    }
  }, []);

  // Gestion du cycle de vie du polling (rafraîchissement automatique)
  useEffect(() => {
    if (pollRef.current) clearInterval(pollRef.current);
    setMessages([]);
    setSendError("");

    if (!selectedRequest) return;

    loadMessages(selectedRequest.id);
    
    pollRef.current = setInterval(() => {
      if (activeRequestRef.current) {
        loadMessages(activeRequestRef.current, { silent: true });
      }
    }, 5000);

    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [selectedRequest, loadMessages]);

  // Scroll automatique au bas du fil
  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Action d'envoi du message
  const handleSend = async () => {
    const text = messageText.trim();
    if (!selectedRequest || !text) return;

    setSending(true);
    setSendError("");

    try {
      const created = await sendMessage(selectedRequest.id, text);
      
      setMessages((prev) => [
        ...prev,
        created?.data || created || {
          id: `tmp-${Date.now()}`,
          content: text,
          senderId: user?.id,
          senderRole: "client",
          createdAt: new Date().toISOString(),
        },
      ]);
      
      setMessageText("");
      loadMessages(selectedRequest.id, { silent: true });
    } catch (err) {
      console.error(err);
      setSendError(
        err?.response?.data?.message ||
        "Échec de l'envoi du message. Assurez-vous que l'intervention est toujours active."
      );
    } finally {
      setSending(false);
    }
  };

  const filteredRequests = requests.filter(
    (r) => !selectedTech || !r.technician || r.technician.id === selectedTech.id
  );

  return (
<div className="min-h-screen bg-gradient-to-br from-white via-violet-50 to-white p-6">
      <div className="max-w-6xl mx-auto">
        
        {/* BOUTON RETOUR & TITRE */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <button
              onClick={() => navigate("/client")}
              className="group mb-2 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              Retour au tableau de bord
            </button>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">
              Centre d'assistance direct
            </h1>
          </div>
        </div>

        {/* ÉTATS DE CHARGEMENT ET ERREURS PRINCIPALES */}
        {loading ? (
          <div className="flex h-96 items-center justify-center rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="w-8 h-8 text-violet-600 animate-spin" />
              <p className="text-sm font-medium text-gray-500">Chargement des données...</p>
            </div>
          </div>
        ) : loadError ? (
          <div className="rounded-xl border border-red-100 bg-red-50 p-5 text-red-800 shadow-sm">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
              <div>
                <h3 className="font-semibold text-sm">Erreur de synchronisation</h3>
                <p className="text-sm mt-1 opacity-90">{loadError}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-red-700 shadow-sm ring-1 ring-inset ring-red-200 hover:bg-red-50 transition"
                >
                  <RefreshCw className="w-3 h-3" /> Réessayer
                </button>
              </div>
            </div>
          </div>
        ) : (
          
          /* LAYOUT PRINCIPAL */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* PANNEAU DE SÉLECTION (Gauche - 5 colonnes) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm space-y-5">
                
                {/* 1. Sélection du Technicien */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                    <User className="w-3.5 h-3.5 inline mr-1.5 text-violet-500 align-text-bottom" />
                    Intervenant
                  </label>
                  
                  {preselected ? (
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-violet-100 bg-violet-50/50 p-3.5">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-10 w-10 shrink-0 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                          {initials(preselected)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-900 truncate">{displayName(preselected)}</p>
                          <p className="text-xs text-gray-500 truncate">{preselected.email}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setSelectedTech(null);
                          setSelectedRequest(null);
                        }}
                        className="text-xs font-semibold text-violet-600 hover:text-violet-800 whitespace-nowrap transition"
                      >
                        Changer
                      </button>
                    </div>
                  ) : technicians.length === 0 ? (
                    <div className="rounded-xl bg-amber-50/60 p-3.5 text-xs text-amber-800 border border-amber-100 flex gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
                      <span>Aucun technicien spécifique filtrable (Mode dégradé).</span>
                    </div>
                  ) : (
                    <div className="relative">
                      <select
                        value={selectedTech?.id || ""}
                        onChange={(e) => {
                          const tech = technicians.find((t) => String(t.id) === e.target.value);
                          setSelectedTech(tech || null);
                          setSelectedRequest(null);
                        }}
                        className="w-full appearance-none rounded-xl border border-gray-200 bg-white pl-3 pr-10 py-2.5 text-sm font-medium text-gray-800 shadow-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition"
                      >
                        <option value="">Tous les techniciens ({technicians.length})</option>
                        {technicians.map((tech) => (
                          <option key={tech.id} value={tech.id}>
                            {displayName(tech)} — {tech.speciality || tech.specialty || "Généraliste"}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                  )}
                </div>

                {/* 2. Sélection de la Demande */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                    <Wrench className="w-3.5 h-3.5 inline mr-1.5 text-violet-500 align-text-bottom" />
                    Dossier d'intervention lié
                  </label>
                  
                  {requests.length === 0 ? (
                    <div className="rounded-xl bg-amber-50/60 p-4 border border-amber-100 text-sm text-amber-800">
                      <p className="font-medium">Aucun ticket actif.</p>
                      <p className="text-xs text-amber-700/90 mt-1">Vous devez posséder une demande d'intervention ouverte pour initier un chat.</p>
                      <button
                        onClick={() => navigate("/client/new")}
                        className="mt-3 text-xs font-bold text-amber-900 underline hover:text-amber-950 block"
                      >
                        Créer une demande maintenant →
                      </button>
                    </div>
                  ) : filteredRequests.length === 0 ? (
                    <div className="rounded-xl border border-gray-100 bg-gray-50/80 p-4 text-center text-xs font-medium text-gray-500">
                      Aucune demande en cours enregistrée avec ce technicien.
                    </div>
                  ) : (
                    <div className="relative">
                      <select
                        value={selectedRequest?.id || ""}
                        onChange={(e) => {
                          const req = requests.find((r) => String(r.id) === e.target.value);
                          setSelectedRequest(req || null);
                        }}
                        className="w-full appearance-none rounded-xl border border-gray-200 bg-white pl-3 pr-10 py-2.5 text-sm font-medium text-gray-800 shadow-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition"
                      >
                        <option value="">Sélectionner une intervention...</option>
                        {filteredRequests.map((req) => (
                          <option key={req.id} value={req.id}>
                            {req.title} [{req.status}]
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                  )}
                </div>
              </div>

              {/* Fiche de Contact Direct */}
              {selectedTech && (selectedTech.phone || selectedTech.email) && (
                <div className="rounded-2xl border border-gray-100 bg-slate-100/70 p-4 shadow-inner">
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2.5">
                    Coordonnées directes
                  </h4>
                  <div className="space-y-2 text-sm font-medium">
                    {selectedTech.phone && (
                      <a
                        href={`tel:${selectedTech.phone}`}
                        className="flex items-center gap-2 text-slate-700 hover:text-violet-600 transition"
                      >
                        <Phone className="w-4 h-4 text-slate-400" />
                        {selectedTech.phone}
                      </a>
                    )}
                    {selectedTech.email && (
                      <a
                        href={`mailto:${selectedTech.email}`}
                        className="flex items-center gap-2 text-slate-700 hover:text-violet-600 transition break-all"
                      >
                        <Mail className="w-4 h-4 text-slate-400" />
                        {selectedTech.email}
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* FENÊTRE DE DISCUSSION (Droite - 7 colonnes) */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden flex flex-col h-[520px]">
                
                {/* Entête du chat */}
                <div className="bg-slate-50 border-b border-gray-100 px-5 py-3.5 flex items-center justify-between">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-gray-900 truncate">
                      {selectedRequest ? selectedRequest.title : "Messagerie"}
                    </h3>
                    <p className="text-xs text-gray-500 truncate">
                      {selectedRequest ? `${selectedRequest.category || 'Ticket'} • Statut : ${selectedRequest.status}` : "Veuillez sélectionner un dossier"}
                    </p>
                  </div>
                  {selectedRequest && (
                    <button
                      onClick={() => loadMessages(selectedRequest.id)}
                      disabled={messagesLoading}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-200/60 transition disabled:opacity-40"
                      title="Rafraîchir la discussion"
                    >
                      <RefreshCw className={`w-4 h-4 ${messagesLoading ? 'animate-spin text-violet-600' : ''}`} />
                    </button>
                  )}
                </div>

                {/* Zone d'affichage des messages */}
                <div className="flex-1 bg-slate-50/30 p-4 overflow-y-auto flex flex-col gap-3">
                  {!selectedRequest ? (
                    <div className="m-auto text-center max-w-xs p-4">
                      <div className="w-12 h-12 bg-violet-50 rounded-full flex items-center justify-center mx-auto mb-3 text-violet-500">
                        <MessageSquare className="w-6 h-6" />
                      </div>
                      <p className="text-sm font-semibold text-gray-800">Aucune conversation active</p>
                      <p className="text-xs text-gray-400 mt-1">Sélectionnez une demande d'intervention sur la gauche pour ouvrir le canal sécurisé.</p>
                    </div>
                  ) : messagesLoading && messages.length === 0 ? (
                    <div className="m-auto flex flex-col items-center gap-2">
                      <Loader2 className="w-6 h-6 text-violet-500 animate-spin" />
                      <span className="text-xs font-medium text-gray-400">Chargement du fil...</span>
                    </div>
                  ) : messagesError ? (
                    <div className="m-auto p-3 bg-red-50 text-red-700 border border-red-100 rounded-xl text-xs font-medium">
                      {messagesError}
                    </div>
                  ) : messages.length === 0 ? (
                    <div className="m-auto text-center p-4">
                      <p className="text-xs font-semibold text-gray-400">Discussion ouverte.</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">Écrivez un message ci-dessous pour lancer l'échange technique.</p>
                    </div>
                  ) : (
                    messages.map((msg, idx) => {
                      const isMine = msg.senderId === user?.id || msg.senderRole === "client";
                      return (
                        <div
                          key={msg.id || idx}
                          className={`max-w-[80%] px-3.5 py-2 rounded-2xl text-sm shadow-sm tracking-wide leading-relaxed ${
                            isMine
                              ? "self-end bg-violet-600 text-white rounded-tr-none font-medium"
                              : "self-start bg-white border border-gray-200/60 text-gray-800 rounded-tl-none"
                          }`}
                        >
                          <p className="whitespace-pre-wrap">{msg.content}</p>
                          {msg.createdAt && (
                            <p className={`text-[9px] mt-1 text-right font-normal tracking-tight ${isMine ? "text-violet-200" : "text-gray-400"}`}>
                              {new Date(msg.createdAt).toLocaleString("fr-FR", {
                                day: "2-digit", month: "2-digit",
                                hour: "2-digit", minute: "2-digit",
                              })}
                            </p>
                          )}
                        </div>
                      );
                    })
                  )}
                  <div ref={threadEndRef} />
                </div>

                {/* Erreur d'envoi contextualisée */}
                {sendError && (
                  <div className="px-4 py-2 bg-red-50 border-t border-red-100 text-red-700 flex items-center gap-2 text-xs font-semibold">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{sendError}</span>
                  </div>
                )}

                {/* Zone d'écriture de message */}
                <div className="p-3 border-t border-gray-100 bg-white flex items-end gap-2">
                  <div className="flex-1 relative">
                    <textarea
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      rows={2}
                      placeholder={
                        selectedRequest
                          ? "Votre réponse ou question ici..."
                          : "Sélectionnez d'abord un dossier d'intervention..."
                      }
                      className="w-full pl-3 pr-3 py-2 text-sm rounded-xl border border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 shadow-inner resize-none outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400 disabled:bg-gray-50 disabled:cursor-not-allowed transition"
                      disabled={!selectedRequest || sending}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSend();
                        }
                      }}
                    />
                  </div>
                  
                  <button
                    onClick={handleSend}
                    disabled={sending || !selectedRequest || !messageText.trim()}
                    className="h-10 px-4 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:bg-slate-100 text-white disabled:text-gray-400 font-semibold text-sm shadow-md shadow-violet-100 disabled:shadow-none transition flex items-center justify-center gap-2 shrink-0 disabled:cursor-not-allowed"
                  >
                    {sending ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                    <span>{sending ? "Envoi..." : "Envoyer"}</span>
                  </button>
                </div>

              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}