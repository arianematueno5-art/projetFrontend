// src/pages/LoginPage.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Mail, Lock, LogIn, Wrench, User, AlertCircle, Loader2,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const loginSchema = z.object({
  email: z.string().min(1, "L'email est requis").email("Email invalide"),
  password: z.string().min(1, "Mot de passe requis"),
});

// Rôle → route de redirection
const ROLE_ROUTES = {
  PARTICULIER:   "/client",
  TECHNICIAN:    "/technician",
  ADMINISTRATOR: "/admin",
};

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [serverError, setServerError] = useState(null);
  const [isLoading, setIsLoading]     = useState(false);

  // Indicateur visuel uniquement — la redirection réelle vient du rôle serveur
  const [selectedType, setSelectedType] = useState("PARTICULIER");

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    setServerError(null);
    try {
      const response = await login(data.email, data.password);

      if (!response.success) {
        setServerError(response.error);
        return;
      }

      // ✅ Le rôle vient du serveur (normalisé en MAJUSCULES dans AuthContext)
      const userRole    = response.user?.role;
      const destination = ROLE_ROUTES[userRole] ?? "/client";
      console.log("✅ Redirection →", destination, "| rôle serveur →", userRole);
      navigate(destination);

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e27] via-[#111642] to-[#1a0e35] flex items-center justify-center p-4">
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl w-full max-w-md p-8">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-violet-500/20 rounded-xl mb-4">
            <Wrench className="w-6 h-6 text-violet-400" />
          </div>
          <h1 className="text-xl font-semibold text-white">TechManager</h1>
          <p className="text-sm text-gray-400 mt-1">Connectez-vous à votre espace</p>
        </div>

        {/* ── Sélecteur de type de compte (visuel) ── */}
        <div className="grid grid-cols-2 gap-3 mb-7">
          <button
            type="button"
            onClick={() => setSelectedType("PARTICULIER")}
            className={`flex flex-col items-center gap-1.5 py-3 px-4 rounded-xl border-2 transition-all ${
              selectedType === "PARTICULIER"
                ? "border-violet-500 bg-violet-500/15 text-white"
                : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20"
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-xs font-medium">Particulier</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedType("TECHNICIAN")}
            className={`flex flex-col items-center gap-1.5 py-3 px-4 rounded-xl border-2 transition-all ${
              selectedType === "TECHNICIAN"
                ? "border-emerald-500 bg-emerald-500/15 text-white"
                : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20"
            }`}
          >
            <Wrench className="w-5 h-5" />
            <span className="text-xs font-medium">Technicien</span>
          </button>
        </div>

        {/* ── Formulaire ── */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Adresse email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="email"
                placeholder="vous@exemple.com"
                {...register("email")}
                className={`w-full pl-9 pr-4 py-2.5 text-sm border rounded-lg bg-white/5 text-white placeholder-gray-500
                  focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors ${
                  errors.email ? "border-red-500/50 bg-red-500/10" : "border-white/10"
                }`}
              />
            </div>
            {errors.email && (
              <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Mot de passe</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="password"
                placeholder="••••••••"
                {...register("password")}
                className={`w-full pl-9 pr-4 py-2.5 text-sm border rounded-lg bg-white/5 text-white placeholder-gray-500
                  focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors ${
                  errors.password ? "border-red-500/50 bg-red-500/10" : "border-white/10"
                }`}
              />
            </div>
            {errors.password && (
              <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.password.message}
              </p>
            )}
          </div>

          {serverError && (
            <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <p className="text-sm text-red-400">{serverError}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full flex items-center justify-center gap-2 py-2.5 text-white text-sm font-medium rounded-lg transition-all disabled:opacity-50 mt-2 ${
              selectedType === "TECHNICIAN"
                ? "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500"
                : "bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500"
            }`}
          >
            {isLoading ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Connexion en cours...</>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                Se connecter en tant que {selectedType === "TECHNICIAN" ? "Technicien" : "Particulier"}
              </>
            )}
          </button>

        </form>

        {/* Lien inscription */}
        <p className="text-center text-xs text-gray-500 mt-6">
          Pas encore de compte ?{" "}
          <Link to="/register" className="text-violet-400 hover:underline font-medium">
            S'inscrire
          </Link>
        </p>

      </div>
    </div>
  );
};

export default LoginPage;
