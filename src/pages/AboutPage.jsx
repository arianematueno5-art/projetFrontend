
import {
  Users,
  Target,
  ShieldCheck,
  Clock,
  Award,
  Wrench,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AboutPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#0a0e27]">

      {/* HERO */}
      <section className="bg-gradient-to-r from-[#1a1150] via-[#15103a] to-[#0d1235] text-white py-24">
        <div className="w-full px-8 lg:px-16 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            À propos de <span className="text-violet-400">TechHome</span>
          </h1>

          <p className="text-xl max-w-4xl mx-auto leading-relaxed">
            TechHome est une plateforme numérique qui facilite la mise en
            relation entre les particuliers et les techniciens qualifiés pour
            toutes les interventions à domicile.
          </p>
        </div>
      </section>

      {/* NOTRE HISTOIRE */}
      <section className="py-20 w-full px-8 lg:px-16 text-center">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">
              Notre Histoire
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-4">
              Trouver un technicien fiable pour une intervention à domicile
              reste souvent difficile. Les particuliers perdent du temps à
              rechercher un professionnel compétent, tandis que de nombreux
              techniciens qualifiés peinent à trouver de nouveaux clients.
            </p>

            <p className="text-gray-400 text-lg leading-relaxed">
              C'est pour répondre à ce besoin que TechHome a été conçu. Notre
              plateforme permet de connecter rapidement les particuliers avec
              des techniciens vérifiés dans plusieurs domaines : plomberie,
              électricité, informatique, maintenance et bien plus encore.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl shadow-xl">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="text-4xl font-bold text-violet-400">100%</h3>
                <p className="text-gray-400">Techniciens vérifiés</p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-violet-400">24/7</h3>
                <p className="text-gray-400">Disponibilité</p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-violet-400">Rapide</h3>
                <p className="text-gray-400">Prise en charge</p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-violet-400">Sécurisé</h3>
                <p className="text-gray-400">Plateforme fiable</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="bg-[#0d1235] py-20">
        <div className="w-full px-8 lg:px-16 text-center">
          <Target
            size={60}
            className="mx-auto text-violet-400 mb-6"
          />

          <h2 className="text-4xl font-bold mb-6 text-white">
            Notre Mission
          </h2>

          <p className="max-w-4xl mx-auto text-lg text-gray-400 leading-relaxed">
            Offrir une solution simple, rapide et sécurisée permettant aux
            particuliers de trouver des techniciens compétents pour leurs
            besoins à domicile tout en offrant aux professionnels une
            visibilité accrue et de nouvelles opportunités de travail.
          </p>
        </div>
      </section>

      {/* VALEURS */}
      <section className="py-20 bg-[#111642]">
        <div className="w-full px-8 lg:px-16 text-center">

          <h2 className="text-4xl font-bold text-center mb-14 text-white">
            Nos Valeurs
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-lg text-center">
              <ShieldCheck
                size={50}
                className="mx-auto text-green-400 mb-4"
              />
              <h3 className="text-2xl font-semibold mb-3 text-white">
                Confiance
              </h3>
              <p className="text-gray-400">
                Nous vérifions les profils des techniciens afin de garantir
                des interventions de qualité.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-lg text-center">
              <Clock
                size={50}
                className="mx-auto text-violet-400 mb-4"
              />
              <h3 className="text-2xl font-semibold mb-3 text-white">
                Réactivité
              </h3>
              <p className="text-gray-400">
                Nos utilisateurs trouvent rapidement un professionnel adapté
                à leur besoin.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-lg text-center">
              <Award
                size={50}
                className="mx-auto text-orange-400 mb-4"
              />
              <h3 className="text-2xl font-semibold mb-3 text-white">
                Excellence
              </h3>
              <p className="text-gray-400">
                Nous encourageons la qualité de service et la satisfaction
                client.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* POUR QUI */}
      <section className="py-20 bg-[#0a0e27]">
        <div className="w-full px-8 lg:px-16 text-center">

          <h2 className="text-4xl font-bold text-center mb-14 text-white">
            Une plateforme pensée pour tous
          </h2>

          <div className="grid lg:grid-cols-2 gap-10">

            <div className="bg-violet-500/10 border border-violet-500/20 p-10 rounded-3xl">
              <Users
                size={50}
                className="text-violet-400 mb-4"
              />

              <h3 className="text-3xl font-bold mb-4 text-white">
                Pour les Particuliers
              </h3>

              <p className="text-gray-300 leading-relaxed">
                Trouvez rapidement un technicien qualifié, consultez les
                profils disponibles et bénéficiez d'interventions fiables à
                domicile.
              </p>
            </div>

            <div className="bg-orange-500/10 border border-orange-500/20 p-10 rounded-3xl">
              <Wrench
                size={50}
                className="text-orange-400 mb-4"
              />

              <h3 className="text-3xl font-bold mb-4 text-white">
                Pour les Techniciens
              </h3>

              <p className="text-gray-300 leading-relaxed">
                Développez votre activité, gagnez en visibilité et recevez
                des demandes d'intervention provenant de particuliers près de
                chez vous.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-violet-700 to-purple-600 text-white py-20">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold mb-6 text-white">
            Rejoignez l'aventure TechHome
          </h2>

          <p className="text-xl mb-8 text-violet-200">
            Ensemble, construisons une plateforme qui simplifie les
            interventions à domicile et valorise le savoir-faire des
            techniciens.
          </p>

          <button
            onClick={() => navigate("/login")}
            className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-8 py-4 rounded-xl font-bold hover:from-orange-400 hover:to-amber-400 hover:scale-105 transition"
          >
            Commencer maintenant
          </button>
        </div>
      </section>

    </div>
  );
}