
import {
  Users,
  Target,
  ShieldCheck,
  Clock,
  Award,
  Wrench,
} from "lucide-react";

export default function AboutPage() {
  return (
    <>
      

      <div className="bg-gray-50 min-h-screen">

        {/* HERO */}
        <section className="bg-gradient-to-r from-blue-800 to-blue-600 text-white py-24">
          <div className="w-full px-8 lg:px-16 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              À propos de <span className="text-cyan-300">TechConnect</span>
            </h1>

            <p className="text-xl max-w-4xl mx-auto leading-relaxed">
              TechConnect est une plateforme numérique qui facilite la mise en
              relation entre les particuliers et les techniciens qualifiés pour
              toutes les interventions à domicile.
            </p>
          </div>
        </section>

        {/* NOTRE HISTOIRE */}
        <section className="w-full px-8 lg:px-16 text-center">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                Notre Histoire
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                Trouver un technicien fiable pour une intervention à domicile
                reste souvent difficile. Les particuliers perdent du temps à
                rechercher un professionnel compétent, tandis que de nombreux
                techniciens qualifiés peinent à trouver de nouveaux clients.
              </p>

              <p className="text-gray-600 text-lg leading-relaxed">
                C'est pour répondre à ce besoin que TechConnect a été conçu. Notre
                plateforme permet de connecter rapidement les particuliers avec
                des techniciens vérifiés dans plusieurs domaines : plomberie,
                électricité, informatique, maintenance et bien plus encore.
              </p>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-xl">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h3 className="text-4xl font-bold text-blue-600">100%</h3>
                  <p className="text-gray-600">Techniciens vérifiés</p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold text-blue-600">24/7</h3>
                  <p className="text-gray-600">Disponibilité</p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold text-blue-600">Rapide</h3>
                  <p className="text-gray-600">Prise en charge</p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold text-blue-600">Sécurisé</h3>
                  <p className="text-gray-600">Plateforme fiable</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MISSION */}
        <section className="bg-white py-20">
          <div className="w-full px-8 lg:px-16 text-center">
            <Target
              size={60}
              className="mx-auto text-blue-600 mb-6"
            />

            <h2 className="text-4xl font-bold mb-6">
              Notre Mission
            </h2>

            <p className="max-w-4xl mx-auto text-lg text-gray-600 leading-relaxed">
              Offrir une solution simple, rapide et sécurisée permettant aux
              particuliers de trouver des techniciens compétents pour leurs
              besoins à domicile tout en offrant aux professionnels une
              visibilité accrue et de nouvelles opportunités de travail.
            </p>
          </div>
        </section>

        {/* VALEURS */}
        <section className="py-20 bg-gray-100">
          <div className="w-full px-8 lg:px-16 text-center">

            <h2 className="text-4xl font-bold text-center mb-14">
              Nos Valeurs
            </h2>

            <div className="grid md:grid-cols-3 gap-10">

              <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                <ShieldCheck
                  size={50}
                  className="mx-auto text-green-600 mb-4"
                />
                <h3 className="text-2xl font-semibold mb-3">
                  Confiance
                </h3>
                <p className="text-gray-600">
                  Nous vérifions les profils des techniciens afin de garantir
                  des interventions de qualité.
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                <Clock
                  size={50}
                  className="mx-auto text-blue-600 mb-4"
                />
                <h3 className="text-2xl font-semibold mb-3">
                  Réactivité
                </h3>
                <p className="text-gray-600">
                  Nos utilisateurs trouvent rapidement un professionnel adapté
                  à leur besoin.
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                <Award
                  size={50}
                  className="mx-auto text-orange-500 mb-4"
                />
                <h3 className="text-2xl font-semibold mb-3">
                  Excellence
                </h3>
                <p className="text-gray-600">
                  Nous encourageons la qualité de service et la satisfaction
                  client.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* POUR QUI */}
        <section className="py-20 bg-white">
          <div className="w-full px-8 lg:px-16 text-center">

            <h2 className="text-4xl font-bold text-center mb-14">
              Une plateforme pensée pour tous
            </h2>

            <div className="grid lg:grid-cols-2 gap-10">

              <div className="bg-blue-50 p-10 rounded-3xl">
                <Users
                  size={50}
                  className="text-blue-600 mb-4"
                />

                <h3 className="text-3xl font-bold mb-4">
                  Pour les Particuliers
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  Trouvez rapidement un technicien qualifié, consultez les
                  profils disponibles et bénéficiez d'interventions fiables à
                  domicile.
                </p>
              </div>

              <div className="bg-green-50 p-10 rounded-3xl">
                <Wrench
                  size={50}
                  className="text-green-600 mb-4"
                />

                <h3 className="text-3xl font-bold mb-4">
                  Pour les Techniciens
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  Développez votre activité, gagnez en visibilité et recevez
                  des demandes d'intervention provenant de particuliers près de
                  chez vous.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-blue-700 text-white py-20">
          <div className="max-w-5xl mx-auto text-center px-6">
            <h2 className="text-4xl font-bold mb-6">
              Rejoignez l'aventure TechConnect
            </h2>

            <p className="text-xl mb-8">
              Ensemble, construisons une plateforme qui simplifie les
              interventions à domicile et valorise le savoir-faire des
              techniciens.
            </p>

            <button className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold hover:scale-105 transition">
              Commencer maintenant
            </button>
          </div>
        </section>

      </div>
    </>
  );
}