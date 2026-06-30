import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, LayoutDashboard, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsOpen(false);
  };

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="bg-[#070919]/95 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50 w-full">
      <div className="px-6 w-full">

        {/* ================= DESKTOP ================= */}
        <div className="flex items-center justify-between h-16">

          {/* LOGO */}
          <Link
            to="/"
            className="text-xl font-bold flex-shrink-0"
            onClick={closeMenu}
          >
            <span className="text-violet-400">Tech</span>
            <span className="text-white">Home</span>
          </Link>

          {/* MENU CENTRÉ */}
          <div className="hidden md:flex flex-1 justify-center">
            <div className="flex items-center gap-20 font-bold text-xl">
              <Link to="/" className="text-gray-300 hover:text-violet-400 transition">
                Accueil
              </Link>
              <Link to="/services" className="text-gray-300 hover:text-violet-400 transition">
                Services
              </Link>
              <Link to="/about" className="text-gray-300 hover:text-violet-400 transition">
                À propos
              </Link>
              <Link to="/contact" className="text-gray-300 hover:text-violet-400 transition">
                Contact
              </Link>
            </div>
          </div>

          {/* BOUTONS DROITE */}
          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 px-4 py-2 border border-violet-500 text-violet-400 rounded-lg hover:bg-violet-500 hover:text-white transition"
                >
                  <LayoutDashboard size={16} />
                  Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                >
                  <LogOut size={16} />
                  Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 border border-violet-500 text-violet-400 font-bold text-xl rounded-lg hover:bg-violet-500 hover:text-white transition"
                >
                  Connexion
                </Link>

                <Link
                  to="/register"
                  className="px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-xl rounded-lg hover:from-orange-400 hover:to-amber-400 transition"
                >
                  Inscription
                </Link>
              </>
            )}
          </div>

          {/* HAMBURGER */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>
      </div>

      {/* ================= MOBILE ================= */}
      {isOpen && (
        <div className="md:hidden bg-[#0d1235] border-t border-white/10">
          <div className="flex flex-col px-6 py-5 space-y-4">

            {/* MENU MOBILE */}
            <Link to="/" onClick={closeMenu} className="text-white">
              Accueil
            </Link>

            <Link to="/services" onClick={closeMenu} className="text-white">
              Services
            </Link>

            <Link to="/about" onClick={closeMenu} className="text-white">
              À propos
            </Link>

            <Link to="/contact" onClick={closeMenu} className="text-white">
              Contact
            </Link>

            <hr className="border-white/10" />

            {/* AUTH MOBILE */}
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-2 border border-violet-500 text-violet-400 py-2 rounded-lg"
                >
                  <LayoutDashboard size={16} />
                  Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 bg-red-600 text-white py-2 rounded-lg"
                >
                  <LogOut size={16} />
                  Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="text-center border border-violet-500 text-violet-400 py-2 rounded-lg"
                >
                  Connexion
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="text-center bg-gradient-to-r from-orange-500 to-amber-500 text-white py-2 rounded-lg hover:from-orange-400 hover:to-amber-400"
                >
                  Inscription
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}