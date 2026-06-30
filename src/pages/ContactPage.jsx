import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0a0e27] relative overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl"></div>
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-violet-600/5 rounded-full blur-3xl"></div>

      <div className="relative z-10">

        {/* HERO */}
        <section className="bg-gradient-to-r from-[#1a1150] via-[#15103a] to-[#0d1235] text-white py-24">
          <div className="w-full px-8 lg:px-16 text-center">

            <span className="inline-block bg-white/10 backdrop-blur px-5 py-2 rounded-full text-sm mb-6">
              Support & Assistance
            </span>

            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Contactez-nous
            </h1>

            <p className="text-xl max-w-3xl mx-auto text-violet-200">
              Une question ou un besoin d'aide ? Notre équipe vous répond rapidement.
            </p>

          </div>
        </section>

        {/* MAIN */}
        <section className="w-full px-8 lg:px-16 py-20">
          <div className="grid lg:grid-cols-2 gap-12">

            {/* LEFT */}
            <div>

              <h2 className="text-4xl font-bold text-white mb-6">
                Nous sommes à votre écoute
              </h2>

              <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                TechHome vous accompagne dans toutes vos démarches :
                recherche de technicien, problème technique ou assistance générale.
              </p>

              <div className="space-y-5">

                <div className="bg-white/5 backdrop-blur-sm p-5 rounded-2xl border border-white/10 shadow-sm flex gap-4 hover:shadow-lg hover:border-violet-500/30 transition">
                  <Mail className="text-violet-400" />
                  <div>
                    <h3 className="font-semibold text-white">Email</h3>
                    <p className="text-gray-400">contact@techHome.com</p>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-sm p-5 rounded-2xl border border-white/10 shadow-sm flex gap-4 hover:shadow-lg hover:border-violet-500/30 transition">
                  <Phone className="text-violet-400" />
                  <div>
                    <h3 className="font-semibold text-white">Téléphone</h3>
                    <p className="text-gray-400">+237 693890809</p>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-sm p-5 rounded-2xl border border-white/10 shadow-sm flex gap-4 hover:shadow-lg hover:border-violet-500/30 transition">
                  <MapPin className="text-violet-400" />
                  <div>
                    <h3 className="font-semibold text-white">Adresse</h3>
                    <p className="text-gray-400">Bafoussam, Cameroun</p>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-sm p-5 rounded-2xl border border-white/10 shadow-sm flex gap-4 hover:shadow-lg hover:border-violet-500/30 transition">
                  <Clock className="text-violet-400" />
                  <div>
                    <h3 className="font-semibold text-white">Horaires</h3>
                    <p className="text-gray-400">Lundi - Samedi : 08h - 18h</p>
                  </div>
                </div>

              </div>
            </div>

            {/* FORM */}
            <div className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl shadow-xl border border-white/10">

              <h2 className="text-3xl font-bold mb-8 text-white">
                Envoyer un message
              </h2>

              <form className="space-y-5">

                <input
                  type="text"
                  placeholder="Nom complet"
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none"
                />

                <input
                  type="email"
                  placeholder="Adresse email"
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none"
                />

                <input
                  type="text"
                  placeholder="Sujet"
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none"
                />

                <textarea
                  rows="5"
                  placeholder="Votre message..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none"
                />

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition"
                >
                  <Send size={18} />
                  Envoyer le message
                </button>

              </form>

            </div>

          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 px-8 lg:px-16">

          <h2 className="text-4xl font-bold text-center mb-14 text-white">
            Questions fréquentes
          </h2>

          <div className="max-w-4xl mx-auto space-y-6">

            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 shadow-sm">
              <h3 className="font-bold text-white mb-2">
                Comment contacter un technicien ?
              </h3>
              <p className="text-gray-400">
                Utilisez la page de recherche pour choisir un technicien et envoyer une demande.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 shadow-sm">
              <h3 className="font-bold text-white mb-2">
                Le service est-il gratuit ?
              </h3>
              <p className="text-gray-400">
                L'inscription est gratuite, vous payez uniquement les interventions.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 shadow-sm">
              <h3 className="font-bold text-white mb-2">
                Les techniciens sont-ils vérifiés ?
              </h3>
              <p className="text-gray-400">
                Oui, tous les profils sont vérifiés avant validation.
              </p>
            </div>

          </div>

        </section>

        {/* CTA */}
        <section className="py-24 px-8 lg:px-16">

          <div className="bg-gradient-to-r from-violet-700 to-purple-600 rounded-[40px] p-14 text-center text-white shadow-2xl">

            <h2 className="text-4xl font-bold mb-6">
              Besoin d'aide immédiate ?
            </h2>

            <p className="text-violet-200 text-lg mb-10">
              Notre équipe est disponible pour vous accompagner à tout moment.
            </p>

            <button className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-10 py-4 rounded-2xl font-bold hover:from-orange-400 hover:to-amber-400 hover:scale-105 transition">
              Contacter le support
            </button>

          </div>

        </section>

      </div>
    </div>
  );
}