import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Send, Loader2, Star } from "lucide-react";
import {
  getRequestById,
  getMessages,
  sendMessage,
  rateRequest,
} from "../../api/client.api";
import { useAuth } from "../../context/AuthContext";

const statusConfig = {
  pending: { label: "En attente", class: "bg-amber-100 text-amber-700" },
  in_progress: { label: "En cours", class: "bg-blue-100 text-blue-700" },
  completed: { label: "Terminé", class: "bg-emerald-100 text-emerald-700" },
  cancelled: { label: "Annulé", class: "bg-gray-100 text-gray-500" },
};

const RequestDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [request, setRequest] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);

  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [loadingRating, setLoadingRating] = useState(false);

  const bottomRef = useRef(null);

  /* ---------------- LOAD ---------------- */
  useEffect(() => {
    const load = async () => {
      const [req, msgs] = await Promise.all([
        getRequestById(Number(id)),
        getMessages(Number(id)),
      ]);

      setRequest(req);
      setMessages(msgs);
      if (req?.rating) setRating(req.rating);
    };

    load();
  }, [id]);

  /* auto scroll chat */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!request) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <Loader2 className="w-6 h-6 animate-spin text-violet-500" />
      </div>
    );
  }

  const isCompleted = request.status === "completed";

  /* ---------------- SEND MESSAGE ---------------- */
  const handleSend = async () => {
    if (!text.trim()) return;

    setSending(true);
    try {
      const msg = await sendMessage(Number(id), text);
      setMessages((prev) => [...prev, msg]);
      setText("");
    } finally {
      setSending(false);
    }
  };

  /* ---------------- RATE ---------------- */
  const handleRate = async () => {
    if (!rating) return;

    setLoadingRating(true);
    try {
      const updated = await rateRequest(Number(id), {
        rating,
        comment,
      });

      setRequest(updated);
    } finally {
      setLoadingRating(false);
    }
  };

  const status = statusConfig[request.status];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-violet-50 to-white p-6">

      {/* BACK */}
      <button
        onClick={() => navigate("/client")}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Retour
      </button>

      {/* CONTAINER */}
      <div className="max-w-3xl mx-auto space-y-6">

        {/* REQUEST INFO */}
        <div className="bg-white border border-violet-100 rounded-2xl p-6 shadow-sm">

          <div className="flex justify-between items-start gap-4 mb-3">
            <h1 className="text-lg font-semibold text-gray-900">
              {request.title}
            </h1>

            <span className={`text-xs px-3 py-1 rounded-full ${status.class}`}>
              {status.label}
            </span>
          </div>

          <p className="text-gray-600 text-sm mb-3">
            {request.description}
          </p>

          <div className="flex gap-4 text-xs text-gray-500">
            <span>
              Catégorie: <span className="text-gray-700">{request.category}</span>
            </span>

            {request.technician && (
              <span>
                Technicien:{" "}
                <span className="text-gray-700">
                  {request.technician.name}
                </span>
              </span>
            )}
          </div>
        </div>

        {/* CHAT */}
        <div className="bg-white border border-violet-100 rounded-2xl shadow-sm overflow-hidden">

          <div className="p-4 border-b text-sm font-medium text-gray-800">
            Messagerie
          </div>

          {/* messages */}
          <div className="p-4 space-y-3 max-h-80 overflow-y-auto bg-violet-50/30">

            {messages.length === 0 ? (
              <p className="text-center text-gray-400 text-sm py-6">
                Aucun message pour le moment
              </p>
            ) : (
              messages.map((m) => {
                const isMe = m.senderId === user?.id;

                return (
                  <div
                    key={m.id}
                    className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`
                        max-w-[75%] px-3 py-2 rounded-xl text-sm shadow-sm
                        ${isMe
                          ? "bg-violet-600 text-white rounded-br-sm"
                          : "bg-white border border-gray-100 text-gray-800 rounded-bl-sm"
                        }
                      `}
                    >
                      {!isMe && (
                        <p className="text-xs text-violet-600 font-medium mb-1">
                          {m.senderName}
                        </p>
                      )}

                      <p>{m.content}</p>

                      <p className="text-[10px] mt-1 opacity-60">
                        {new Date(m.createdAt).toLocaleTimeString("fr-FR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                );
              })
            )}

            <div ref={bottomRef} />
          </div>

          {/* input */}
          {!isCompleted && (
            <div className="flex gap-2 p-3 border-t bg-white">

              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && handleSend()
                }
                placeholder="Écrire un message..."
                className="
                  flex-1 px-3 py-2 text-sm
                  border border-violet-100
                  rounded-xl
                  focus:ring-2 focus:ring-violet-400
                  outline-none
                "
              />

              <button
                onClick={handleSend}
                disabled={!text.trim() || sending}
                className="
                  px-4 rounded-xl
                  bg-violet-600 hover:bg-violet-500
                  text-white
                  disabled:opacity-50
                  flex items-center justify-center
                "
              >
                {sending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>

            </div>
          )}
        </div>

        {/* RATING */}
        {isCompleted && (
          <div className="bg-white border border-violet-100 rounded-2xl p-6 shadow-sm">

            <h2 className="text-sm font-semibold mb-4">
              {request.rating
                ? "Votre évaluation"
                : "Évaluer l’intervention"}
            </h2>

            {/* stars */}
            <div className="flex gap-1 mb-4">
              {[1,2,3,4,5].map((n) => (
                <button
                  key={n}
                  onMouseEnter={() => setHover(n)}
                  onMouseLeave={() => setHover(0)}
                  onClick={() => setRating(n)}
                  disabled={!!request.rating}
                >
                  <Star
                    className={`
                      w-6 h-6 transition
                      ${(hover || rating) >= n
                        ? "fill-amber-400 text-amber-400"
                        : "text-gray-300"
                      }
                    `}
                  />
                </button>
              ))}
            </div>

            {!request.rating ? (
              <>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={3}
                  placeholder="Commentaire (optionnel)"
                  className="
                    w-full p-3 text-sm
                    border border-violet-100
                    rounded-xl
                    focus:ring-2 focus:ring-violet-400
                    outline-none
                  "
                />

                <button
                  onClick={handleRate}
                  disabled={!rating || loadingRating}
                  className="
                    mt-3 px-4 py-2 rounded-xl
                    bg-violet-600 text-white
                    hover:bg-violet-500
                    flex items-center gap-2
                  "
                >
                  {loadingRating && <Loader2 className="w-4 h-4 animate-spin" />}
                  Envoyer
                </button>
              </>
            ) : (
              <p className="text-sm text-gray-500 italic">
                {request.ratingComment || "Aucun commentaire"}
              </p>
            )}

          </div>
        )}

      </div>
    </div>
  );
};

export default RequestDetailPage;