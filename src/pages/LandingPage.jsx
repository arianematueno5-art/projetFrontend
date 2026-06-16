import { useState } from "react";
import { motion } from "framer-motion";
import {
  Wrench,
  ShieldCheck,
  Clock3,
  Star,
  Zap,
  Droplets,
  Monitor,
  Paintbrush,
  Trees,
  Lock,
  AirVent,
  LifeBuoy,
} from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

const features = [
  {
    icon: <ShieldCheck size={40} />,
    title: "Techniciens vérifiés",
    desc: "Tous les professionnels sont validés avant de rejoindre la plateforme.",
  },
  {
    icon: <Clock3 size={40} />,
    title: "Intervention rapide",
    desc: "Trouvez un expert disponible près de chez vous en quelques minutes.",
  },
  {
    icon: <LifeBuoy size={40} />,
    title: "Support 24/7",
    desc: "Une assistance disponible à tout moment pour vous accompagner.",
  },
  {
    icon: <Star size={40} />,
    title: "Avis certifiés",
    desc: "Consultez les retours réels des clients.",
  },
];

const categories = [
  { icon: <Zap size={28} />, label: "Électricité" },
  { icon: <Droplets size={28} />, label: "Plomberie" },
  { icon: <AirVent size={28} />, label: "Climatisation" },
  { icon: <Lock size={28} />, label: "Serrurerie" },
  { icon: <Monitor size={28} />, label: "Informatique" },
  { icon: <Wrench size={28} />, label: "Électroménager" },
  { icon: <Paintbrush size={28} />, label: "Peinture" },
  { icon: <Trees size={28} />, label: "Jardinage" },
];

export default function LandingPage({ onNavigate }) {
  const [search, setSearch] = useState("");

  // ✅ CENTRAL NAVIGATION (SENIOR STYLE)
  const goToAuth = (mode = "register") => {
    onNavigate("auth", { authMode: mode });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-['Sora',sans-serif]">
      
      {/* HERO SECTION */}
<section className="bg-slate-50 w-full overflow-hidden">
  
  <div className="grid lg:grid-cols-2 items-center min-h-[80vh]">

    {/* LEFT */}
    <div className="pl-6 lg:pl-20 pr-6 py-16">

      <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
        Interventions à domicile
      </span>

      <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900 mb-6">
        Trouvez un technicien
        <br />
        qualifié pour
        <span className="text-blue-600"> tous vos besoins</span>
        <br />
        à domicile
      </h1>

      <p className="text-lg text-gray-600 max-w-xl mb-10">
        Plomberie, électricité, climatisation, menuiserie et plus encore.
        Des professionnels fiables et proches de chez vous.
      </p>

      <div className="flex flex-wrap gap-4">
        <button
          onClick={() => goToAuth("register")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition"
        >
          Demander une intervention
        </button>

        <button className="border border-gray-300 bg-white hover:bg-gray-50 px-8 py-4 rounded-xl font-semibold text-slate-700 transition">
          Voir les services
        </button>
      </div>

    </div>

    {/* RIGHT (IMAGE FULL EDGE) */}
    <div className="relative w-full h-full">

      <img
        src="https://tse4.mm.bing.net/th/id/OIP.bKgwF4SKW_AVdm35LmB7sQHaHa?r=0&cb=thfvnextfalcon2&pid=ImgDet&w=178&h=178&c=7&dpr=1.5&o=7&rm=3"
        alt="Technicien"
        className="w-full h-[80vh] object-cover rounded-tl-full rounded-bl-full rounded-l-[60px]"
      />

      {/* FLOATING CARD */}
      <div className="absolute bottom-8 right-8 bg-blue-900 text-white px-6 py-4 rounded-2xl shadow-xl">

        <p className="font-semibold">Intervention rapide</p>
        <p className="text-sm text-blue-100">Disponible 24h/24</p>

      </div>

    </div>

  </div>

</section>

      {/* SERVICES + FEATURES */}
      <section className="relative py-28 bg-slate-950">

        <div className="w-full px-8 lg:px-16 text-center">

          {/* TITLE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Un seul endroit pour tous vos besoins
            </h2>

            <p className="text-white/60 text-lg">
              Trouvez rapidement un technicien qualifié selon votre problème
            </p>
          </motion.div>

          {/* SERVICES */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 mb-20"
          >
            {categories.map((c) => (
              <motion.button
                key={c.label}
                variants={item}
                whileHover={{ scale: 1.05 }}
                onClick={() => goToAuth("register")}
                className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6 text-white hover:bg-white/10 transition"
              >
                <div className="flex justify-center text-blue-400 mb-4">
                  {c.icon}
                </div>
                <div className="text-center font-semibold">
                  {c.label}
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* FEATURES */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((f) => (
              <motion.div
                key={f.title}
                variants={item}
                whileHover={{ y: -8 }}
                className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 text-white"
              >
                <div className="text-blue-400 mb-4">
                  {f.icon}
                </div>

                <h3 className="font-bold text-lg mb-2">
                  {f.title}
                </h3>

                <p className="text-white/60 text-sm leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <div className="text-center mt-16">
            <button
              onClick={() => goToAuth("register")}
              className="px-10 py-4 bg-blue-500 text-white font-bold rounded-xl hover:bg-blue-600 transition"
            >
              Trouver un technicien maintenant
            </button>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-white pt-16 pb-8">
        <div className="w-full px-8 lg:px-16 text-center">

          <div className="grid md:grid-cols-3 gap-10">

            <div>
              <h3 className="text-2xl font-bold mb-4">
                <span className="text-blue-500">Tech</span>Connect
              </h3>

              <p className="text-slate-400">
                La plateforme qui connecte les particuliers aux meilleurs techniciens à domicile.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-slate-400">
                <li>Services</li>
                <li>Techniciens</li>
                <li>Devenir technicien</li>
                <li>Contact</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-slate-400">
                <li>Bafoussam, Cameroun</li>
                <li>+237 6XX XXX XXX</li>
                <li>support@TechConnect.com</li>
              </ul>
            </div>

          </div>

          <div className="border-t border-slate-800 mt-12 pt-6 text-center text-slate-500">
            © 2026 TechConnect. Tous droits réservés.
          </div>

        </div>
      </footer>

    </div>
  );
}