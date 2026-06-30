import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2, Send } from "lucide-react";
import { createRequest } from "../../api/client.api";

const categories = [
  "Plomberie",
  "Électricité",
  "Menuiserie",
  "Climatisation",
  "Réseau / Informatique",
  "Peinture",
  "Maçonnerie",
  "Autre",
];

const schema = z.object({
  title: z.string().min(5, "Titre trop court (min 5 caractères)"),
  category: z.string().min(1, "Choisissez une catégorie"),
  description: z.string().min(20, "Décrivez le problème (min 20 caractères)"),
  priority: z.enum(["low", "medium", "high"]),
  scheduledAt: z.string().optional(),
});

const NewRequestPage = () => {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      priority: "medium",
    },
  });

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      await createRequest(data);
      navigate("/client");
    } finally {
      setSaving(false);
    }
  };

  const inputStyle =
    "w-full px-3 py-2.5 text-sm rounded-xl border border-violet-100 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-violet-300 transition";

  const labelStyle = "block text-sm font-medium text-gray-900 mb-1.5";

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

      {/* CARD CONTAINER */}
      <div className="max-w-2xl mx-auto bg-white border border-violet-100 rounded-3xl shadow-sm p-8">

        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Nouvelle demande
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Décrivez votre problème, un technicien sera assigné rapidement.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

          {/* TITLE */}
          <div className="text-sm text-gray-800 mt-2">
            <label className={labelStyle}>
              Titre <span className="text-red-500">*</span>
            </label>
            <input
              {...register("title")}
              placeholder="Ex: Fuite sous l'évier"
              className={inputStyle}
            />
            {errors.title && (
              <p className="text-xs text-red-500 mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* CATEGORY */}
          <div className="text-sm text-gray-800 mt-2">
            <label className={labelStyle}>
              Catégorie <span className="text-red-500">*</span>
            </label>
            <select {...register("category")} className={inputStyle}>
              <option value="">Sélectionner une catégorie</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="text-xs text-red-500 mt-1">
                {errors.category.message}
              </p>
            )}
          </div>

          {/* DESCRIPTION */}
          <div className="text-sm text-gray-800 mt-2">
            <label className={labelStyle}>
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              {...register("description")}
              rows={4}
              placeholder="Décrivez le problème en détail..."
              className={`${inputStyle} resize-none`}
            />
            {errors.description && (
              <p className="text-xs text-red-500 mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* PRIORITY + DATE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div className="text-sm text-gray-800 mt-2">
              <label className={labelStyle}>Urgence</label>
              <select {...register("priority")} className={inputStyle}>
                <option value="low">Basse</option>
                <option value="medium">Moyenne</option>
                <option value="high">Haute (urgent)</option>
              </select>
            </div>

            <div className="text-sm text-gray-800 mt-2">
              <label className={labelStyle}>Date souhaitée</label>
              <input
                type="datetime-local"
                {...register("scheduledAt")}
                className={inputStyle}
              />
            </div>

          </div>

          {/* ACTIONS */}
          <div className="flex gap-3 pt-4">

            <button
              type="button"
              onClick={() => navigate("/client")}
              className="flex-1 py-3 rounded-xl border border-violet-100 text-gray-700 hover:bg-violet-50 transition"
            >
              Annuler
            </button>

            <button
              type="submit"
              disabled={saving}
              className="
                flex-1 py-3 rounded-xl
                bg-violet-600 hover:bg-violet-500
                text-white font-medium
                shadow-md shadow-violet-200
                transition flex items-center justify-center gap-2
                disabled:opacity-60
              "
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              {saving ? "Envoi..." : "Envoyer la demande"}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
};

export default NewRequestPage;