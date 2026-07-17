import {
  Wrench,
  Zap,
  Wifi,
  Droplets,
  ShieldCheck,
  Clock,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const services = [
  {
    icon: <Zap size={40} />,
    title: "Électricité",
    description:
      "Installation, dépannage électrique, remplacement de prises et maintenance.",
  },
  {
    icon: <Wifi size={40} />,
    title: "Informatique",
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
    title: "Menuiserie",
    description:
      "Petits travaux, montage de meubles et interventions diverses à domicile.",
  },
];

export default function ServicesPage() {
  const navigate = useNavigate();
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a0e27]">

      {/* DECORATIONS */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl"></div>

      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-3xl"></div>

      <div className="relative z-10">

        {/* HERO */}
       <section className="relative w-full h-screen overflow-hidden text-white">
  {/* Image de fond */}
  <img
    src="https://img.freepik.com/photos-premium/engineer-of-african-american-descent-smiling-standing-crosslegged-at-manufacturing-facility-generate-ai_905417-6572.jpg"
    alt="Technicien"
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* Voile sombre */}
  <div className="absolute inset-0 bg-black/50"></div>

  {/* Contenu */}
  <div className="relative z-10 flex flex-col items-center justify-center h-full px-8 text-center">
    <span className="inline-block bg-white/10 backdrop-blur px-5 py-2 rounded-full text-sm mb-6">
      Services professionnels à domicile
    </span>

    <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
      Trouvez un technicien qualifié
      <br />
      en quelques clics
    </h1>

    <p className="text-xl max-w-3xl text-violet-200 mb-10">
      TechHome met en relation les particuliers avec des professionnels
      compétents pour tous leurs besoins d'intervention à domicile.
    </p>

    <button className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:from-orange-400 hover:to-amber-400 transition duration-300">
      Réserver une intervention
    </button>
  </div>
</section>

        {/* SERVICES */}
        <section className="py-24">
          <div className="w-full px-8 lg:px-16 text-center">

            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-white mb-5">
                Nos Services
              </h2>

              <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                Une large gamme de prestations réalisées par des
                techniciens qualifiés et vérifiés.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 shadow-lg p-8 hover:-translate-y-3 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="text-violet-400 mb-5">
                    {service.icon}
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed">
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

            <h2 className="text-5xl font-bold text-center text-white mb-16">
              Pourquoi choisir TechHome?
            </h2>

            <div className="grid md:grid-cols-3 gap-10">

              <div className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl border border-white/10 shadow-lg text-center hover:shadow-xl transition">
                <ShieldCheck
                  size={55}
                  className="mx-auto text-violet-400 mb-5"
                />

                <h3 className="text-2xl font-bold text-white mb-4">
                  Techniciens Vérifiés
                </h3>

                <p className="text-gray-400">
                  Tous nos techniciens passent par un processus
                  de vérification avant d'intégrer la plateforme.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl border border-white/10 shadow-lg text-center hover:shadow-xl transition">
                <Clock
                  size={55}
                  className="mx-auto text-violet-400 mb-5"
                />

                <h3 className="text-2xl font-bold text-white mb-4">
                  Intervention Rapide
                </h3>

                <p className="text-gray-400">
                  Trouvez rapidement un professionnel proche
                  de chez vous disponible pour intervenir.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl border border-white/10 shadow-lg text-center hover:shadow-xl transition">
                <Wrench
                  size={55}
                  className="mx-auto text-violet-400 mb-5"
                />

                <h3 className="text-2xl font-bold text-white mb-4">
                  Services Variés
                </h3>

                <p className="text-gray-400">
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

            <h2 className="text-5xl font-bold text-center text-white mb-16">
              Comment ça marche ?
            </h2>

            <div className="grid md:grid-cols-3 gap-8">

              <div className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl border border-white/10 shadow-lg hover:shadow-xl transition">
                <div className="w-16 h-16 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-3xl font-bold mb-6">
                  1
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  Décrivez votre besoin
                </h3>

                <p className="text-gray-400">
                  Expliquez simplement votre problème ou
                  le service recherché.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl border border-white/10 shadow-lg hover:shadow-xl transition">
                <div className="w-16 h-16 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-3xl font-bold mb-6">
                  2
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  Choisissez un expert
                </h3>

                <p className="text-gray-400">
                  Comparez les profils et sélectionnez
                  le technicien le mieux adapté.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl border border-white/10 shadow-lg hover:shadow-xl transition">
                <div className="w-16 h-16 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-3xl font-bold mb-6">
                  3
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  Intervention rapide
                </h3>

                <p className="text-gray-400">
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
      <div className="absolute inset-0 bg-gradient-to-r from-[#1a1150] via-[#15103a] to-[#0d1235]"></div>

      {/* BLOBS (discrets) */}
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>

      
      {/* CONTENT */}
      <div className="relative z-10 text-center px-6">

        <h2 className="text-5xl md:text-5xl font-bold text-white mb-6">
          Besoin d’un professionnel ?
        </h2>

        <p className="text-xl text-violet-200 max-w-3xl mx-auto mb-10">
          Rejoignez des centaines d’utilisateurs qui font confiance à
          TechHome pour leurs interventions à domicile.
        </p>

        <button
          onClick={() => navigate("/login")}
          className="inline-flex mb-6 items-center gap-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:from-orange-400 hover:to-amber-400 transition-all duration-300 shadow-xl"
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