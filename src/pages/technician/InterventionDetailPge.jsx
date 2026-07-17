import { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft, Send, Loader2, Clock, CheckCircle2,
  Calendar, Phone, Tag, AlertTriangle, MessageSquare,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import {
  getMyInterventions, getMessages, sendMessage, changeInterventionStatus,
} from "../../api/technician.api";

const statusConfig = {
  PENDING:     { label: "En attente", cls: "bg-amber-100 text-amber-700 border-amber-200"      },
  IN_PROGRESS: { label: "En cours",   cls: "bg-blue-100 text-blue-700 border-blue-200"         },
  COMPLETED:   { label: "Terminée",   cls: "bg-emerald-100 text-emerald-700 border-emerald-200" },
  CANCELLED:   { label: "Annulée",    cls: "bg-gray-100 text-gray-500 border-gray-200"          },
};

export default function InterventionDetailPage() {
  const { id }   = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [intervention, setIntervention] = useState(null);
  const [messages,     setMessages]     = useState([]);
  const [text,         setText]         = useState("");
  const [sending,      setSending]      = useState(false);
  const [updating,     setUpdating]     = useState(false);
  const [loading,      setLoading]      = useState(true);
  const [error,        setError]        = useState("");

  const bottomRef = useRef(null);
  const pollRef   = useRef(null);
  const numId     = Number(id);

  // ── Chargement initial ──────────────────────────────────────────────────
  useEffect(() => {
    let ok = true;
    (async () => {
      try {
        // getInterventionById retourne 500 — on charge toutes les interventions
        // et on filtre localement pour éviter le crash backend
        const [allIv, msgs] = await Promise.all([
          getMyInterventions(),
          getMessages(numId),
        ]);
        if (!ok) return;
        const iv = Array.isArray(allIv) ? allIv.find(i => i.id === numId) : null;
        if (!iv) { setError("Intervention introuvable."); setLoading(false); return; }
        setIntervention(iv);
        setMessages(Array.isArray(msgs) ? msgs : []);
      } catch (e) {
        if (ok) setError(e.message || "Impossible de charger l'intervention.");
      } finally {
        if (ok) setLoading(false);
      }
    })();
    return () => { ok = false; };
  }, [numId]);

  // ── Polling 2s ──────────────────────────────────────────────────────────
  const poll = useCallback(async () => {
    try {
      const msgs = await getMessages(numId);
      setMessages(prev => {
        const next = Array.isArray(msgs) ? msgs : [];
        if (next.length !== prev.length) return next;
        return prev;
      });
    } catch { /* silencieux */ }
  }, [numId]);

  useEffect(() => {
    if (!intervention) return;
    const closed = intervention.status === "COMPLETED" || intervention.status === "CANCELLED";
    if (closed) return;
    pollRef.current = setInterval(poll, 2000);
    return () => clearInterval(pollRef.current);
  }, [intervention, poll]);

  // ── Scroll auto ─────────────────────────────────────────────────────────
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ── Envoi ────────────────────────────────────────────────────────────────
  const handleSend = async () => {
    if (!text.trim()) return;
    setSending(true);
    try {
      const msg = await sendMessage(numId, text.trim());
      setMessages(p => [...p, msg]);
      setText("");
    } catch (e) {
      alert(e.message || "Erreur d'envoi.");
    } finally {
      setSending(false);
    }
  };

  // ── Statut ───────────────────────────────────────────────────────────────
  const handleStatus = async (next) => {
    setUpdating(true);
    try {
      const up = await changeInterventionStatus(numId, next);
      setIntervention(up);
    } catch (e) {
      alert(e.message || "Erreur.");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-white via-violet-50 to-white flex items-center justify-center">
      <Loader2 className="w-8 h-8 text-violet-600 animate-spin" />
    </div>
  );

  if (error || !intervention) return (
    <div className="min-h-screen bg-gradient-to-br from-white via-violet-50 to-white flex items-center justify-center p-6">
      <div className="bg-white border border-red-100 rounded-2xl p-8 shadow text-center max-w-sm">
        <AlertTriangle className="w-10 h-10 text-red-400 mx-auto mb-3" />
        <p className="text-gray-700 text-sm mb-4">{error || "Intervention introuvable."}</p>
        <button onClick={() => navigate("/technician/interventions")}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-purple-600">
          Retour
        </button>
      </div>
    </div>
  );

  const closed = intervention.status === "COMPLETED" || intervention.status === "CANCELLED";
  const sc     = statusConfig[intervention.status] ?? statusConfig.PENDING;
  const client = intervention.particulier?.user;

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-violet-50 to-white p-5">

      <button onClick={() => navigate("/technician/interventions")}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-5">
        <ArrowLeft className="w-4 h-4" /> Retour
      </button>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-4">

        {/* ── GAUCHE ── */}
        <div className="lg:col-span-2 space-y-4">

          {/* Infos intervention */}
          <div className="bg-white border border-violet-100 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-extrabold text-violet-600">
                #DM-{String(intervention.id).padStart(3, "0")}
              </span>
              <span className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${sc.cls}`}>
                {sc.label}
              </span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">{intervention.description}</p>
            {intervention.category?.description && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-violet-100 text-violet-700">
                <Tag className="w-3 h-3" />{intervention.category.description}
              </span>
            )}
            <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(intervention.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
            </p>
          </div>

          {/* Fiche client */}
          <div className="bg-white border border-violet-100 rounded-2xl p-5 shadow-sm">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Client</p>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                {((client?.firstName?.[0] ?? "") + (client?.lastName?.[0] ?? "")).toUpperCase() || "?"}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{client?.firstName} {client?.lastName}</p>
                <p className="text-xs text-gray-400">{client?.email}</p>
              </div>
            </div>
            {client?.phoneNumber && (
              <a href={`tel:${client.phoneNumber}`}
                className="flex items-center gap-2 text-sm text-orange-500 font-medium mt-1">
                <Phone className="w-3.5 h-3.5" />{client.phoneNumber}
              </a>
            )}
          </div>

          {/* Actions statut */}
          {!closed && (
            <div className="bg-white border border-violet-100 rounded-2xl p-5 shadow-sm space-y-2">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Statut</p>
              {intervention.status === "PENDING" && (
                <button disabled={updating} onClick={() => handleStatus("IN_PROGRESS")}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-orange-500 to-amber-500 disabled:opacity-50">
                  {updating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Clock className="w-4 h-4" />}
                  Démarrer
                </button>
              )}
              {intervention.status === "IN_PROGRESS" && (
                <button disabled={updating} onClick={() => handleStatus("COMPLETED")}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-green-600 disabled:opacity-50">
                  {updating ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                  Terminer
                </button>
              )}
            </div>
          )}
        </div>

        {/* ── CHAT ── */}
        <div className="lg:col-span-3 bg-white border border-violet-100 rounded-2xl shadow-sm flex flex-col overflow-hidden" style={{ minHeight: 520 }}>

          {/* Header */}
          <div className="flex items-center gap-2 px-5 py-4 border-b border-violet-100 bg-violet-50/40">
            <MessageSquare className="w-4 h-4 text-violet-600" />
            <span className="text-sm font-bold text-gray-800">Messagerie</span>
            {!closed && (
              <span className="ml-auto flex items-center gap-1.5 text-xs text-green-600 font-semibold">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                En direct
              </span>
            )}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-violet-50/10">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-10">
                <MessageSquare className="w-10 h-10 text-violet-200 mb-3" />
                <p className="text-sm font-medium text-gray-500">Aucun message</p>
                <p className="text-xs text-gray-400 mt-1">Démarrez la conversation</p>
              </div>
            ) : messages.map((m, i) => {
              const mine = m.senderId === user?.id;
              return (
                <div key={m.id ?? i} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                  {!mine && (
                    <div className="w-7 h-7 rounded-full bg-violet-100 flex items-center justify-center text-violet-600 text-xs font-bold shrink-0 mr-2 mt-1">
                      {m.senderName?.[0]?.toUpperCase() ?? "C"}
                    </div>
                  )}
                  <div className={`max-w-[72%] px-3.5 py-2.5 rounded-2xl text-sm shadow-sm ${
                    mine
                      ? "bg-gradient-to-br from-violet-600 to-purple-600 text-white rounded-br-none"
                      : "bg-white border border-violet-100 text-gray-800 rounded-bl-none"
                  }`}>
                    {!mine && m.senderName && (
                      <p className="text-xs font-bold text-violet-500 mb-1">{m.senderName}</p>
                    )}
                    <p>{m.content}</p>
                    {m.createdAt && (
                      <p className={`text-[10px] mt-1 ${mine ? "text-violet-200 text-right" : "text-gray-400"}`}>
                        {new Date(m.createdAt).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          {!closed ? (
            <div className="flex gap-2 p-3 border-t border-violet-100 bg-white">
              <input value={text}
                onChange={e => setText(e.target.value)}
                onKeyDown={e => e.key === "Enter" && !e.shiftKey && handleSend()}
                placeholder="Écrire un message..."
                className="flex-1 px-4 py-2.5 text-sm border border-violet-100 rounded-xl text-gray-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-violet-400 transition" />
              <button onClick={handleSend} disabled={!text.trim() || sending}
                className="px-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white disabled:opacity-40 flex items-center justify-center transition">
                {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </div>
          ) : (
            <div className="px-5 py-3 border-t border-violet-100 bg-white text-center">
              <p className="text-xs text-gray-400">Intervention terminée — messagerie fermée.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
