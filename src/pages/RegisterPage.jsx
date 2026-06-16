import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, UserPlus, AlertCircle, CheckCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Vérification mot de passe côté client
    if (form.password !== form.confirmPassword) {
      setError("❌ Les mots de passe ne correspondent pas.");
      return;
    }

    if (form.password.length < 8) {
      setError("❌ Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }

    setLoading(true);
    const result = await register({
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      password: form.password,
      confirmPassword: form.confirmPassword,
    });
    setLoading(false);

    if (result.success) {
      setSuccess("✅ Compte créé ! Vérifiez votre email pour activer votre compte.");
      // Redirige vers le login après 2.5s
      setTimeout(() => navigate("/login"), 2500);
    } else {
      setError(result.error || "Une erreur est survenue lors de l'inscription.");
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* Partie gauche */}
      <div
        className="hidden lg:flex lg:w-1/2 text-white items-center justify-center p-12 bg-cover bg-center relative"
        style={{ backgroundImage: "url('/imgtech.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-md">
          <h1 className="text-6xl font-bold mb-6">
            <span className="text-blue-500">Dom</span>Tech
          </h1>

          <h2 className="text-3xl font-bold mb-4">
            Rejoignez TechConnect
          </h2>

          <p className="text-lg leading-relaxed">
            Créez votre compte et accédez à une plateforme qui connecte
            les particuliers aux techniciens qualifiés pour toutes les
            interventions à domicile.
          </p>
        </div>
      </div>

      {/* Partie droite */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-50 px-6 py-10">
        <div className="w-full max-w-lg bg-white shadow-xl rounded-3xl p-8">

          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">
              Inscription
            </h2>

            <p className="text-gray-500 mt-2">
              Créez votre compte gratuitement
            </p>
          </div>

          {/* MESSAGE ERREUR / SUCCESS */}
          {error && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 p-3 rounded-xl mb-4 text-sm">
              <AlertCircle size={16} className="shrink-0" />
              {error}
            </div>
          )}

          {success && (
            <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-600 p-3 rounded-xl mb-4 text-sm">
              <CheckCircle size={16} className="shrink-0" />
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Prénom */}
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Prénom</label>
              <div className="flex items-center border rounded-xl px-4 focus-within:border-blue-500 transition">
                <User size={20} className="text-gray-400" />
                <input
                  id="register-firstName"
                  name="firstName"
                  placeholder="Entrez votre prénom"
                  value={form.firstName}
                  onChange={handleChange}
                  type="text"
                  className="w-full p-3 outline-none bg-transparent"
                  required
                />
              </div>
            </div>

            {/* Nom */}
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Nom</label>
              <div className="flex items-center border rounded-xl px-4 focus-within:border-blue-500 transition">
                <User size={20} className="text-gray-400" />
                <input
                  id="register-lastName"
                  name="lastName"
                  placeholder="Entrez votre nom"
                  value={form.lastName}
                  onChange={handleChange}
                  type="text"
                  className="w-full p-3 outline-none bg-transparent"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Adresse email
              </label>

              <div className="flex items-center border rounded-xl px-4 focus-within:border-blue-500 transition">
                <Mail size={20} className="text-gray-400" />
                <input
                  id="register-email"
                  name="email"
                  placeholder="Entrez votre adresse email"
                  value={form.email}
                  onChange={handleChange}
                  type="email"
                  className="w-full p-3 outline-none bg-transparent"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Mot de passe
              </label>

              <div className="flex items-center border rounded-xl px-4 focus-within:border-blue-500 transition">
                <Lock size={20} className="text-gray-400" />
                <input
                  id="register-password"
                  name="password"
                  placeholder="Minimum 8 caractères"
                  value={form.password}
                  onChange={handleChange}
                  type="password"
                  className="w-full p-3 outline-none bg-transparent"
                  autoComplete="new-password"
                  required
                />
              </div>
            </div>

            {/* Confirmation */}
            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Confirmer le mot de passe
              </label>

              <div className="flex items-center border rounded-xl px-4 focus-within:border-blue-500 transition">
                <Lock size={20} className="text-gray-400" />
                <input
                  id="register-confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirmez votre mot de passe"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  type="password"
                  className="w-full p-3 outline-none bg-transparent"
                  autoComplete="new-password"
                  required
                />
              </div>
            </div>

            {/* CGU */}
            <div className="flex items-start gap-2 text-sm">
              <input
                id="register-cgu"
                type="checkbox"
                className="mt-1 cursor-pointer"
                required
              />
              <label htmlFor="register-cgu" className="text-gray-600 cursor-pointer">
                J'ai lu et j'accepte les{" "}
                <span className="text-blue-600 hover:underline cursor-pointer">
                  conditions d'utilisation
                </span>{" "}
                et la{" "}
                <span className="text-blue-600 hover:underline cursor-pointer">
                  politique de confidentialité
                </span>
              </label>
            </div>

            {/* Bouton */}
            <button
              id="register-submit"
              type="submit"
              disabled={loading || !!success}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
            >
              <UserPlus size={20} />
              {loading ? "Création en cours..." : "Créer un compte"}
            </button>

          </form>

          {/* Connexion */}
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Vous avez déjà un compte ?
            </p>

            <Link to="/login" className="text-blue-600 font-semibold hover:underline">
              Se connecter
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
}