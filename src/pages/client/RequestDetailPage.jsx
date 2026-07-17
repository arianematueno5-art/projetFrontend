import { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft, Send, Loader2, Star, Calendar,
  Wrench, User, Phone, AlertTriangle, MessageSquare,
} from "lucide-react";
import { getRequestById, getMessages, sendMessage, rateRequest } from "../../api/client.api";
import { useAuth } from "../../context/AuthContext";

const STATUS = {
  pending:     { label: "En attente", cls: "bg-orange-100 text-orange-700 border-orange-200"  },
  in_progress: { label: "En cours",   cls: "bg-blue-100 text-blue-700 border-blue-200"        },
  completed:   { label: "Terminée",   cls: "bg-emerald-100 text-emerald-700 border-emerald-200" },
  cancelled:   { label: "Annulée",    cls: "bg-gray-100 text-gray-500 border-gray-200"         },
};

export default function RequestDetailPage() {
  const { id }   = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const numId    = Number(id);

  const [request,  setRequest]  = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState("");
  const [text,     setText]     = useState("");
  const [sending,  setSending]  = useState(false);

  const [rating,        setRating]        = useState(0);
  const [hover,         setHover]         = useState(0);
  const [comment,       setComment]       = useState("");
  const [ratingLoading, setRatingLoading] = useState(false);

  const bottomRef = useRef(null);
  const pollRef   = useRef(null);

  // ── Chargement initial ──────────────────────────────────────────────────
  useEffect(() => {
    let ok = true;
    (async () => {
      try {
        const [req, msgs] = await Promise.all([
          getRequestById(numId),
          getMessages(numId),
        ]);
        if (!ok) return;
        setRequest(req);
        setMessages(Array.isArray(msgs) ? msgs : []);
        if (req?.rating) setRating(req.rating);
      } catch (e) {
        if (ok) setError("Impossible de charger la demande.");
      } finally {
        if (ok) setLoading(false);
      }
    })();
    return () => { ok = false; };
  }, [numId]);

  // ── Polling 2s ──────────────────────────────────────────────────────────
  const poll = useCallback(async () => {
    try {
      const data = await getMessages(numId);
      setMessages(prev => {
        const next = Array.isArray(data) ? data : [];
        return next.length !== prev.length ? next : prev;
      });
    } catch { /* silencieux */ }
  }, [numId]);

  useEffect(() => {
    if (!request) return;
    const closed = request.status === "completed" || request.status === "cancelled";
    if (closed) return;
    pollRef.current = setInterval(poll, 2000);
    return () => clearInterval(pollRef.current);
  }, [request, poll]);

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
    } catch { alert("Erreur lors de l'envoi."); }
    finally   { setSending(false); }
  };

  // ── Notation ─────────────────────────────────────────────────────────────
  const handleRate = async () => {
    if (!rating) return;
    setRatingLoading(true);
    try {
      const up = await rateRequest(numId, { rating, comment });
      setRequest(up);
    } finally { setRatingLoading(false); }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
    </div>
  );

  if (error || !request) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 p-6">
      <AlertTriangle className="w-10 h-10 text-orange-400" />
      <p className="text-sm text-gray-600 text-center">{error || "Demande introuvable."}</p>
      <button onClick={() => navigate("/client")}
        className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-purple-600">
        Retour
      </button>
    </div>
  );

  const closed = request.status === "completed" || request.status === "cancelled";
  const sc     = STATUS[request.status] ?? STATUS.pending;

  return (
    <div className="p-5">
      <button onClick={() => navigate("/client")}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-5">
        <ArrowLeft className="w-4 h-4" /> Retour
      </button>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-4">

        {/* ── GAUCHE : infos ── */}
        <div className="lg:col-span-2 space-y-4">

          {/* Infos demande */}
          <div className="bg-white border border-violet-100 rounded-2xl p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h1 className="text-base font-bold text-gray-900">{request.title || "Intervention"}</h1>
              <span className={`text-xs px-2.5 py-1 rounded-full font-semibold border shrink-0 ${sc.cls}`}>
                {sc.label}
              </span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">{request.description}</p>
            <div className="space-y-2 text-xs text-gray-500">
              {request.category && (
                <span className="flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-violet-500" />
                  {request.category}
                </span>
              )}
              {request.createdAt && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(request.createdAt).toLocaleDateString("fr-FR")}
                </span>
              )}
            </div>
          </div>

          {/* Technicien */}
          {request.technician && (
            <div className="bg-white border border-violet-100 rounded-2xl p-5 shadow-sm">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Technicien</p>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {request.technician.name?.[0]?.toUpperCase() ?? "T"}
                </div>
                <p className="text-sm font-semibold text-gray-900">{request.technician.name}</p>
              </div>
              {request.technician.phone && (
                <a href={`tel:${request.technician.phone}`}
                  className="flex items-center gap-2 text-sm text-orange-500 font-medium">
                  <Phone className="w-3.5 h-3.5" />{request.technician.phone}
                </a>
              )}
            </div>
          )}

          {/* Notation */}
          {request.status === "completed" && (
            <div className="bg-white border border-violet-100 rounded-2xl p-5 shadow-sm">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Évaluation</p>
              <div className="flex gap-1 mb-3">
                {[1,2,3,4,5].map(n => (
                  <button key={n} disabled={!!request.rating}
                    onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(0)}
                    onClick={() => setRating(n)}>
                    <Star className={`w-6 h-6 transition ${(hover || rating) >= n ? "fill-amber-400 text-amber-400" : "text-gray-300"}`} />
                  </button>
                ))}
              </div>
              {!request.rating ? (
                <>
                  <textarea value={comment} onChange={e => setComment(e.target.value)} rows={2}
                    placeholder="Commentaire..."
                    className="w-full text-sm p-3 border border-violet-100 rounded-xl outline-none focus:ring-2 focus:ring-violet-400 resize-none mb-2 text-gray-800" />
                  <button onClick={handleRate} disabled={!rating || ratingLoading}
                    className="w-full py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-purple-600 disabled:opacity-50">
                    {ratingLoading ? "Envoi..." : "Envoyer l'avis"}
                  </button>
                </>
              ) : (
                <p className="text-xs text-gray-400 italic">Merci pour votre évaluation.</p>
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
              <div className="flex flex-col items-center justify-center h-full py-10 text-center">
                <MessageSquare className="w-10 h-10 text-violet-200 mb-3" />
                <p className="text-sm text-gray-500">Aucun message pour le moment</p>
                <p className="text-xs text-gray-400 mt-1">Écrivez pour contacter votre technicien</p>
              </div>
            ) : messages.map((m, i) => {
              const mine = m.senderId === user?.id;
              return (
                <div key={m.id ?? i} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                  {!mine && (
                    <div className="w-7 h-7 rounded-full bg-violet-100 flex items-center justify-center text-violet-600 text-xs font-bold shrink-0 mr-2 mt-1">
                      {m.senderName?.[0]?.toUpperCase() ?? "T"}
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
                placeholder="Votre message..."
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
