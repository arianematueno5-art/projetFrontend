import {
  Wrench,
  Zap,
  Wifi,
  Droplets,
  ShieldCheck,
  Clock,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: <Zap size={40} />,
    title: "Électricité",
    description:
      "Installation, dépannage électrique, remplacement de prises et maintenance.",
  },
  {
    icon: <Wifi size={40} />,
    title: "Informatique & Réseaux",
    description:
      "Configuration internet, réparation PC, installation de logiciels et réseaux.",
  },
  {
    icon: <Droplets size={40} />,
    title: "Plomberie",
    description:
      "Réparation de fuites, débouchage, installation sanitaire et maintenance.",
  },
  {
    icon: <Wrench size={40} />,
    title: "Maintenance Générale",
    description:
      "Petits travaux, montage de meubles et interventions diverses à domicile.",
  },
];

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-blue-50 via-white to-blue-50">

      {/* DECORATIONS */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl"></div>

      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-blue-300/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-cyan-200/20 rounded-full blur-3xl"></div>

      <div className="relative z-10">

        {/* HERO */}
        <section className="bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500 text-white py-24">
          <div className="w-full px-8 lg:px-16 text-center ">

            <span className="inline-block bg-white/20 backdrop-blur px-5 py-2 rounded-full text-sm mb-6">
              Services professionnels à domicile
            </span>

            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              Trouvez un technicien qualifié
              <br />
              en quelques clics
            </h1>

            <p className="text-xl max-w-3xl mx-auto text-blue-100 mb-10">
              TechConnect met en relation les particuliers avec des
              professionnels compétents pour tous leurs besoins
              d'intervention à domicile.
            </p>

            <button className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition duration-300">
              Réserver une intervention
            </button>

          </div>
        </section>

        {/* SERVICES */}
        <section className="py-24">
          <div className="w-full px-8 lg:px-16 text-center">

            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-gray-900 mb-5">
                Nos Services
              </h2>

              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Une large gamme de prestations réalisées par des
                techniciens qualifiés et vérifiés.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur-sm rounded-3xl border border-blue-100 shadow-lg p-8 hover:-translate-y-3 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="text-blue-600 mb-5">
                    {service.icon}
                  </div>

                  <h3 className="text-2xl font-bold mb-3">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}

            </div>

          </div>
        </section>

        {/* AVANTAGES */}
        <section className="py-24">
          <div className="w-full px-8 lg:px-16 text-center">

            <h2 className="text-5xl font-bold text-center mb-16">
              Pourquoi choisir TechConnect ?
            </h2>

            <div className="grid md:grid-cols-3 gap-10">

              <div className="bg-white/80 backdrop-blur-sm p-10 rounded-3xl border border-blue-100 shadow-lg text-center hover:shadow-xl transition">
                <ShieldCheck
                  size={55}
                  className="mx-auto text-blue-600 mb-5"
                />

                <h3 className="text-2xl font-bold mb-4">
                  Techniciens Vérifiés
                </h3>

                <p className="text-gray-600">
                  Tous nos techniciens passent par un processus
                  de vérification avant d'intégrer la plateforme.
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur-sm p-10 rounded-3xl border border-blue-100 shadow-lg text-center hover:shadow-xl transition">
                <Clock
                  size={55}
                  className="mx-auto text-blue-600 mb-5"
                />

                <h3 className="text-2xl font-bold mb-4">
                  Intervention Rapide
                </h3>

                <p className="text-gray-600">
                  Trouvez rapidement un professionnel proche
                  de chez vous disponible pour intervenir.
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur-sm p-10 rounded-3xl border border-blue-100 shadow-lg text-center hover:shadow-xl transition">
                <Wrench
                  size={55}
                  className="mx-auto text-blue-600 mb-5"
                />

                <h3 className="text-2xl font-bold mb-4">
                  Services Variés
                </h3>

                <p className="text-gray-600">
                  Électricité, plomberie, informatique,
                  maintenance et de nombreux autres services.
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* PROCESSUS */}
        <section className="py-24">
          <div className="w-full px-8 lg:px-16 text-center">

            <h2 className="text-5xl font-bold text-center mb-16">
              Comment ça marche ?
            </h2>

            <div className="grid md:grid-cols-3 gap-8">

              <div className="bg-white/80 backdrop-blur-sm p-10 rounded-3xl border border-blue-100 shadow-lg hover:shadow-xl transition">
                <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-3xl font-bold mb-6">
                  1
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  Décrivez votre besoin
                </h3>

                <p className="text-gray-600">
                  Expliquez simplement votre problème ou
                  le service recherché.
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur-sm p-10 rounded-3xl border border-blue-100 shadow-lg hover:shadow-xl transition">
                <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-3xl font-bold mb-6">
                  2
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  Choisissez un expert
                </h3>

                <p className="text-gray-600">
                  Comparez les profils et sélectionnez
                  le technicien le mieux adapté.
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur-sm p-10 rounded-3xl border border-blue-100 shadow-lg hover:shadow-xl transition">
                <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-3xl font-bold mb-6">
                  3
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  Intervention rapide
                </h3>

                <p className="text-gray-600">
                  Le technicien intervient directement
                  à votre domicile selon vos disponibilités.
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* CTA */}
         <section className="relative w-full flex items-center justify-center overflow-hidden">

        {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500"></div>

      {/* BLOBS (discrets) */}
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-300/20 rounded-full blur-3xl"></div>

      
      {/* CONTENT */}
      <div className="relative z-10 text-center px-6">

        <h2 className="text-5xl md:text-5xl font-bold text-white mb-6">
          Besoin d’un professionnel ?
        </h2>

        <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-10">
          Rejoignez des centaines d’utilisateurs qui font confiance à
          TechConnect pour leurs interventions à domicile.
        </p>

        <button
          onClick={() => navigate("/auth")}
          className="inline-flex mb-6 items-center gap-3 bg-white text-blue-700 px-10 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300 shadow-xl"
        >
          Commencer maintenant
          <ArrowRight size={20} />
        </button>

      </div>
    </section>

      </div>
    </div>
  );
}