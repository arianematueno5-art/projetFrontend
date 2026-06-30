// src/pages/RegisterPage.jsx

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User, Mail, Lock, UserPlus, AlertCircle, CheckCircle,
  Wrench, Phone, MapPin, ChevronRight, ChevronLeft,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

// ─── Catégories de spécialité (alignées sur vos InterventionCategory) ───
const SPECIALTIES = [
  "Plomberie",
  "Électricité",
  "Menuiserie",
  "Climatisation",
  "Réseau / Informatique",
  "Peinture",
  "Maçonnerie",
  "Autre",
];

// ─── Sélecteur de rôle ───────────────────────────────────────────────────
const RoleSelector = ({ role, onChange }) => (
  <div className="grid grid-cols-2 gap-3 mb-6">

    <button
      type="button"
      onClick={() => onChange("PARTICULIER")}
      className={`
        flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all
        ${role === "PARTICULIER"
          ? "border-violet-500 bg-violet-500/15 text-white"
          : "border-white/10 bg-white/5 text-gray-400 hover:border-white/30"}
      `}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center
        ${role === "PARTICULIER" ? "bg-violet-500/30" : "bg-white/10"}`}>
        <User size={20} />
      </div>
      <div className="text-center">
        <p className="font-semibold text-sm">Particulier</p>
        <p className="text-xs opacity-60 mt-0.5">Je cherche un technicien</p>
      </div>
      {role === "PARTICULIER" && (
        <span className="text-[10px] bg-violet-500 text-white px-2 py-0.5 rounded-full">
          Sélectionné
        </span>
      )}
    </button>

    <button
      type="button"
      onClick={() => onChange("TECHNICIAN")}
      className={`
        flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all
        ${role === "TECHNICIAN"
          ? "border-emerald-500 bg-emerald-500/15 text-white"
          : "border-white/10 bg-white/5 text-gray-400 hover:border-white/30"}
      `}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center
        ${role === "TECHNICIAN" ? "bg-emerald-500/30" : "bg-white/10"}`}>
        <Wrench size={20} />
      </div>
      <div className="text-center">
        <p className="font-semibold text-sm">Technicien</p>
        <p className="text-xs opacity-60 mt-0.5">Je propose mes services</p>
      </div>
      {role === "TECHNICIAN" && (
        <span className="text-[10px] bg-emerald-500 text-white px-2 py-0.5 rounded-full">
          Sélectionné
        </span>
      )}
    </button>

  </div>
);

// ─── Champ de saisie réutilisable ────────────────────────────────────────
const Field = ({ label, icon: Icon, error, children }) => (
  <div>
    <label className="block text-gray-300 mb-1.5 text-sm font-medium">{label}</label>
    <div className={`flex items-center border rounded-xl px-4 focus-within:border-violet-500 bg-white/5 transition
      ${error ? "border-red-500/60" : "border-white/10"}`}>
      <Icon size={18} className="text-gray-500 shrink-0" />
      {children}
    </div>
    {error && (
      <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
        <AlertCircle size={11} /> {error}
      </p>
    )}
  </div>
);

// ─── Composant principal ──────────────────────────────────────────────────
export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  // Étape : "role" → "info" → "extra" (technicien seulement) → done
  const [step, setStep] = useState("role");
  const [role, setRole] = useState("PARTICULIER");

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
    // Champs technicien
    address: "",
    specialty: "",
    hourlyRate: "",
  });

  const [errors, setErrors]   = useState({});
  const [apiError, setApiError] = useState("");
  const [success, setSuccess]   = useState("");
  const [loading, setLoading]   = useState(false);

  const set = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  // ── Validation étape "info" (commune) ──
  const validateInfo = () => {
    const e = {};
    if (!form.firstName.trim())  e.firstName = "Prénom requis";
    if (!form.lastName.trim())   e.lastName  = "Nom requis";
    if (!form.email.trim())      e.email     = "Email requis";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Email invalide";
    if (!form.password)          e.password  = "Mot de passe requis";
    else if (form.password.length < 8) e.password = "Minimum 8 caractères";
    if (form.password !== form.confirmPassword) e.confirmPassword = "Les mots de passe ne correspondent pas";
    return e;
  };

  // ── Validation étape "extra" (technicien) ──
  const validateExtra = () => {
    const e = {};
    if (!form.specialty) e.specialty = "Choisissez une spécialité";
    if (form.hourlyRate && isNaN(Number(form.hourlyRate))) e.hourlyRate = "Tarif invalide";
    return e;
  };

  // ── Passage à l'étape suivante ──
  const goNext = () => {
    if (step === "role") {
      setStep("info");
      return;
    }
    if (step === "info") {
      const e = validateInfo();
      if (Object.keys(e).length) { setErrors(e); return; }
      if (role === "TECHNICIAN") { setStep("extra"); return; }
      handleSubmit(); // particulier → soumettre directement
    }
    if (step === "extra") {
      const e = validateExtra();
      if (Object.keys(e).length) { setErrors(e); return; }
      handleSubmit();
    }
  };

  // ── Soumission ──
  const handleSubmit = async () => {
    setLoading(true);
    setApiError("");
    try {
      const payload = {
        firstName:       form.firstName,
        lastName:        form.lastName,
        email:           form.email,
        password:        form.password,
        confirmPassword: form.confirmPassword,
        phoneNumber:     form.phoneNumber || undefined,
        role,                                           // ← "PARTICULIER" ou "TECHNICIAN"
        // Champs spécifiques technicien (ignorés si PARTICULIER)
        ...(role === "TECHNICIAN" && {
          address:    form.address   || undefined,
          specialty:  form.specialty || undefined,
          hourlyRate: form.hourlyRate ? Number(form.hourlyRate) : undefined,
        }),
      };

      const result = await register(payload);

      if (result.success) {
        setSuccess("✅ Compte créé ! Vérifiez votre email pour activer votre compte.");
        setTimeout(() => navigate("/"), 2500);
      } else {
        setApiError(result.error || "Une erreur est survenue lors de l'inscription.");
      }
    } finally {
      setLoading(false);
    }
  };

  // ── Indicateur d'étapes ──
  const steps =
    role === "TECHNICIAN"
      ? ["Votre rôle", "Informations", "Profil technicien"]
      : ["Votre rôle", "Informations"];

  const stepIndex = step === "role" ? 0 : step === "info" ? 1 : 2;

  return (
    <div className="min-h-screen flex bg-[#0a0e27]">

      {/* ── Partie gauche ── */}
      <div
        className="hidden lg:flex lg:w-1/2 text-white items-center justify-center p-12 bg-cover bg-center relative"
        style={{ backgroundImage: "url('/imgtech.jpg')" }}
      >
        <div className="absolute inset-0 bg-[#0a0e27]/80" />
        <div className="relative z-10 max-w-md">
          <h1 className="text-6xl font-bold mb-6">
            <span className="text-violet-500">Tech</span>Home
          </h1>
          <h2 className="text-3xl font-bold mb-4">Rejoignez TechHome</h2>
          <p className="text-lg leading-relaxed text-gray-300">
            Créez votre compte et accédez à une plateforme qui connecte
            les particuliers aux techniciens qualifiés pour toutes les
            interventions à domicile.
          </p>

          {/* Badge rôle sélectionné */}
          <div className={`mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
            ${role === "TECHNICIAN"
              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
              : "bg-violet-500/20 text-violet-300 border border-violet-500/30"}`}>
            {role === "TECHNICIAN" ? <Wrench size={16} /> : <User size={16} />}
            {role === "TECHNICIAN" ? "Inscription technicien" : "Inscription particulier"}
          </div>
        </div>
      </div>

      {/* ── Partie droite ── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gradient-to-br from-[#0a0e27] via-[#111642] to-[#1a0e35] px-6 py-10">
        <div className="w-full max-w-lg bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl rounded-3xl p-8">

          {/* Titre */}
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-white">Inscription</h2>
            <p className="text-gray-400 mt-1 text-sm">Créez votre compte gratuitement</p>
          </div>

          {/* ── Stepper ── */}
          <div className="flex items-center gap-2 mb-7">
            {steps.map((label, i) => (
              <div key={i} className="flex items-center gap-2 flex-1">
                <div className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold shrink-0
                  ${i < stepIndex ? "bg-violet-500 text-white"
                    : i === stepIndex ? "bg-violet-500 text-white ring-2 ring-violet-300/40"
                    : "bg-white/10 text-gray-500"}`}>
                  {i < stepIndex ? "✓" : i + 1}
                </div>
                <span className={`text-xs hidden sm:block ${i === stepIndex ? "text-white font-medium" : "text-gray-500"}`}>
                  {label}
                </span>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-px ${i < stepIndex ? "bg-violet-500" : "bg-white/10"}`} />
                )}
              </div>
            ))}
          </div>

          {/* ── Alertes ── */}
          {apiError && (
            <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-xl mb-4 text-sm">
              <AlertCircle size={16} className="shrink-0" />
              {apiError}
            </div>
          )}
          {success && (
            <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 text-green-400 p-3 rounded-xl mb-4 text-sm">
              <CheckCircle size={16} className="shrink-0" />
              {success}
            </div>
          )}

          {/* ══════════════════════════════════════
              ÉTAPE 1 : Choix du rôle
          ══════════════════════════════════════ */}
          {step === "role" && (
            <div>
              <p className="text-gray-300 text-sm mb-4 font-medium">
                Quel est votre profil ?
              </p>
              <RoleSelector role={role} onChange={setRole} />

              {role === "TECHNICIAN" && (
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 mb-4">
                  <p className="text-emerald-300 text-xs">
                    <strong>ℹ️ Compte technicien</strong> — Votre profil sera vérifié par notre
                    équipe avant activation. Vous pourrez ensuite accepter des demandes d'intervention.
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={goNext}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white transition
                  bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500"
              >
                Continuer
                <ChevronRight size={18} />
              </button>
            </div>
          )}

          {/* ══════════════════════════════════════
              ÉTAPE 2 : Informations communes
          ══════════════════════════════════════ */}
          {step === "info" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Field label="Prénom *" icon={User} error={errors.firstName}>
                  <input
                    placeholder="Jean"
                    value={form.firstName}
                    onChange={set("firstName")}
                    className="w-full p-3 outline-none bg-transparent text-white placeholder-gray-500 text-sm"
                  />
                </Field>
                <Field label="Nom *" icon={User} error={errors.lastName}>
                  <input
                    placeholder="Dupont"
                    value={form.lastName}
                    onChange={set("lastName")}
                    className="w-full p-3 outline-none bg-transparent text-white placeholder-gray-500 text-sm"
                  />
                </Field>
              </div>

              <Field label="Adresse email *" icon={Mail} error={errors.email}>
                <input
                  type="email"
                  placeholder="vous@exemple.com"
                  value={form.email}
                  onChange={set("email")}
                  className="w-full p-3 outline-none bg-transparent text-white placeholder-gray-500 text-sm"
                />
              </Field>

              <Field label="Téléphone (optionnel)" icon={Phone} error={errors.phoneNumber}>
                <input
                  type="tel"
                  placeholder="+33 6 00 00 00 00"
                  value={form.phoneNumber}
                  onChange={set("phoneNumber")}
                  className="w-full p-3 outline-none bg-transparent text-white placeholder-gray-500 text-sm"
                />
              </Field>

              <Field label="Mot de passe *" icon={Lock} error={errors.password}>
                <input
                  type="password"
                  placeholder="Minimum 8 caractères"
                  value={form.password}
                  onChange={set("password")}
                  className="w-full p-3 outline-none bg-transparent text-white placeholder-gray-500 text-sm"
                />
              </Field>

              <Field label="Confirmer le mot de passe *" icon={Lock} error={errors.confirmPassword}>
                <input
                  type="password"
                  placeholder="Confirmez votre mot de passe"
                  value={form.confirmPassword}
                  onChange={set("confirmPassword")}
                  className="w-full p-3 outline-none bg-transparent text-white placeholder-gray-500 text-sm"
                />
              </Field>

              {/* CGU */}
              <div className="flex items-start gap-2 text-sm pt-1">
                <input id="cgu" type="checkbox" className="mt-1 cursor-pointer" required />
                <label htmlFor="cgu" className="text-gray-400 cursor-pointer text-xs">
                  J'ai lu et j'accepte les{" "}
                  <span className="text-violet-400 hover:underline">conditions d'utilisation</span>{" "}
                  et la{" "}
                  <span className="text-violet-400 hover:underline">politique de confidentialité</span>
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep("role")}
                  className="flex items-center gap-1.5 px-4 py-3 rounded-xl border border-white/10 text-gray-400 hover:bg-white/5 transition text-sm"
                >
                  <ChevronLeft size={16} /> Retour
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={loading}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white transition
                    bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 disabled:opacity-60"
                >
                  {loading ? "Envoi..." : role === "TECHNICIAN" ? (
                    <><span>Suivant</span><ChevronRight size={18} /></>
                  ) : (
                    <><UserPlus size={18} /><span>Créer mon compte</span></>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════
              ÉTAPE 3 : Profil technicien
          ══════════════════════════════════════ */}
          {step === "extra" && (
            <div className="space-y-4">
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3">
                <p className="text-emerald-300 text-xs font-medium">
                  🔧 Profil technicien — Ces informations aideront les clients à vous trouver
                </p>
              </div>

              {/* Spécialité */}
              <div>
                <label className="block text-gray-300 mb-1.5 text-sm font-medium">
                  Spécialité principale *
                </label>
                <select
                  value={form.specialty}
                  onChange={set("specialty")}
                  className={`w-full px-4 py-3 rounded-xl border bg-white/5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition
                    ${errors.specialty ? "border-red-500/60" : "border-white/10"}`}
                >
                  <option value="" className="bg-[#111642]">Choisir une spécialité</option>
                  {SPECIALTIES.map(s => (
                    <option key={s} value={s} className="bg-[#111642]">{s}</option>
                  ))}
                </select>
                {errors.specialty && (
                  <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle size={11} /> {errors.specialty}
                  </p>
                )}
              </div>

              {/* Tarif horaire */}
              <Field label="Tarif horaire (€/h)" icon={Wrench} error={errors.hourlyRate}>
                <input
                  type="number"
                  min="0"
                  placeholder="Ex : 35"
                  value={form.hourlyRate}
                  onChange={set("hourlyRate")}
                  className="w-full p-3 outline-none bg-transparent text-white placeholder-gray-500 text-sm"
                />
              </Field>

              {/* Adresse */}
              <Field label="Zone d'intervention (optionnel)" icon={MapPin} error={errors.address}>
                <input
                  placeholder="Ex : Paris 75001, ou Île-de-France"
                  value={form.address}
                  onChange={set("address")}
                  className="w-full p-3 outline-none bg-transparent text-white placeholder-gray-500 text-sm"
                />
              </Field>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep("info")}
                  className="flex items-center gap-1.5 px-4 py-3 rounded-xl border border-white/10 text-gray-400 hover:bg-white/5 transition text-sm"
                >
                  <ChevronLeft size={16} /> Retour
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={loading}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white transition
                    bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-60"
                >
                  {loading
                    ? "Création en cours..."
                    : <><UserPlus size={18} /><span>Créer mon compte technicien</span></>
                  }
                </button>
              </div>
            </div>
          )}

          {/* Lien connexion */}
          {!success && (
            <div className="text-center mt-6">
              <p className="text-gray-400 text-sm">Vous avez déjà un compte ?</p>
              <Link to="/login" className="text-violet-400 font-semibold hover:underline text-sm">
                Se connecter
              </Link>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
