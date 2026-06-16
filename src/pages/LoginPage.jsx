import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, LogIn, AlertCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Veuillez remplir tous les champs.");
      return;
    }

    setLoading(true);
    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      navigate("/dashboard", { replace: true });
    } else {
      setError(result.error || "Une erreur est survenue.");
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* Partie gauche */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-700 to-blue-500 text-white items-center justify-center p-12">
        <div className="max-w-md">
          <h1 className="text-6xl font-bold mb-6">
            <span className="text-cyan-300">Dom</span>Tech
          </h1>

          <h2 className="text-3xl font-bold mb-4">
            Bienvenue sur TechConnect
          </h2>

          <p className="text-lg leading-relaxed">
            Trouvez rapidement un technicien qualifié pour vos interventions à
            domicile ou développez votre activité en rejoignant notre réseau
            de professionnels.
          </p>
        </div>
      </div>

      {/* Partie droite */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-50 px-6">
        <div className="w-full max-w-md bg-white shadow-xl rounded-3xl p-8">

          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">
              Connexion
            </h2>

            <p className="text-gray-500 mt-2">
              Accédez à votre espace personnel
            </p>
          </div>

          {/* Message d'erreur */}
          {error && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 p-3 rounded-xl mb-5 text-sm">
              <AlertCircle size={16} className="shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Adresse email
              </label>

              <div className="flex items-center border rounded-xl px-4 focus-within:border-blue-500 transition">
                <Mail size={20} className="text-gray-400" />

                <input
                  id="login-email"
                  type="email"
                  placeholder="exemple@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 outline-none bg-transparent"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Mot de passe
              </label>

              <div className="flex items-center border rounded-xl px-4 focus-within:border-blue-500 transition">
                <Lock size={20} className="text-gray-400" />

                <input
                  id="login-password"
                  type="password"
                  placeholder="********"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3 outline-none bg-transparent"
                  autoComplete="current-password"
                  required
                />
              </div>
            </div>

            {/* Options */}
            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" />
                Se souvenir de moi
              </label>

              <Link
                to="/forgot-password"
                className="text-blue-600 hover:underline"
              >
                Mot de passe oublié ?
              </Link>
            </div>

            {/* Bouton */}
            <button
              id="login-submit"
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
            >
              <LogIn size={20} />
              {loading ? "Connexion en cours..." : "Se connecter"}
            </button>
          </form>

          {/* Inscription */}
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Vous n'avez pas encore de compte ?
            </p>

            <Link
              to="/register"
              className="text-blue-600 font-semibold hover:underline"
            >
              Créer un compte
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
}