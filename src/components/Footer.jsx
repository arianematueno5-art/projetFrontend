import { Link } from "react-router-dom";
import { Wrench, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#070919] border-t border-white/10 text-white">
      <div className="w-full px-8 lg:px-16 pt-16 pb-8">

        <div className="grid md:grid-cols-4 gap-10 mb-12">

          {/* BRAND */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Wrench className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold">
                <span className="text-violet-400">Tech</span>Home
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              La plateforme qui connecte les particuliers aux meilleurs
              techniciens à domicile.
            </p>
          </div>

          {/* NAVIGATION */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-400 hover:text-violet-400 transition text-sm">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-violet-400 transition text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-violet-400 transition text-sm">
                  À propos
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-violet-400 transition text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-3">
              <li className="text-gray-400 text-sm">Électricité</li>
              <li className="text-gray-400 text-sm">Plomberie</li>
              <li className="text-gray-400 text-sm">Climatisation</li>
              <li className="text-gray-400 text-sm">Informatique</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0" />
                Bafoussam, Cameroun
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-orange-400 shrink-0" />
                +237 693890809
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                support@TechHome.com
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 TechHome. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-500 hover:text-violet-400 transition text-sm">
              Mentions légales
            </a>
            <a href="#" className="text-gray-500 hover:text-violet-400 transition text-sm">
              Politique de confidentialité
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
