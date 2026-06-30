import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

export default function LandingPage() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // ✅ CENTRAL NAVIGATION (SENIOR STYLE)
  const goToAuth = (mode = "register") => {
    navigate(mode === "login" ? "/login" : "/register");
  };

  return (
    <div className="min-h-screen bg-[#0a0e27] text-white font-['Sora',sans-serif]">
      
      {/* HERO SECTION */}
<section className="bg-gradient-to-br from-[#0d1235] via-[#111642] to-[#1a0e35] w-full overflow-hidden">
  
  <div className="grid lg:grid-cols-2 items-center min-h-[80vh]">

    {/* LEFT */}
    <div className="pl-6 lg:pl-20 pr-6 py-16">

      <span className="inline-block px-4 py-2 rounded-full bg-violet-500/20 text-violet-300 text-sm font-medium mb-6">
        Interventions à domicile
      </span>

      <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight text-white mb-6">
        Trouvez un technicien
        <br />
        qualifié pour
        <span className="text-violet-400"> tous vos besoins</span>
        <br />
        à domicile
      </h1>

      <p className="text-lg text-gray-400 max-w-xl mb-10">
        Plomberie, électricité, climatisation, menuiserie et plus encore.
        Des professionnels fiables et proches de chez vous.
      </p>

      <div className="flex flex-wrap gap-4">
        <button
          onClick={() => goToAuth("register")}
          className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition"
        >
          Demander une intervention
        </button>

        <button className="border border-white/20 bg-white/5 hover:bg-white/10 px-8 py-4 rounded-xl font-semibold text-gray-300 transition">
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
      <div className="absolute bottom-8 right-8 bg-violet-600 text-white px-6 py-4 rounded-2xl shadow-xl">

        <p className="font-semibold">Intervention rapide</p>
        <p className="text-sm text-violet-200">Disponible 24h/24</p>

      </div>

    </div>

  </div>

</section>

      {/* SERVICES + FEATURES */}
      <section className="relative py-28 bg-[#070919]">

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
                <div className="flex justify-center text-violet-400 mb-4">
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
                <div className="text-violet-400 mb-4">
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
              className="px-10 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-xl hover:from-orange-400 hover:to-amber-400 transition"
            >
              Trouver un technicien maintenant
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}