"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle } from "lucide-react";

const initialForm = { name: "", email: "", subject: "", message: "" };

function validate(form) {
  const errors = {};

  if (!form.name.trim()) {
    errors.name = "Le nom est requis.";
  }

  if (!form.email.trim()) {
    errors.email = "L'email est requis.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Format d'email invalide.";
  }

  if (!form.subject.trim()) {
    errors.subject = "Le sujet est requis.";
  }

  if (!form.message.trim()) {
    errors.message = "Le message est requis.";
  } else if (form.message.trim().length < 10) {
    errors.message = "Le message doit contenir au moins 10 caractères.";
  }

  return errors;
}

function FormField({ label, name, error, as = "input", ...props }) {
  const Tag = as;
  return (
    <div>
      <label htmlFor={name} className="block text-sm text-gray-300 mb-1.5">
        {label}
      </label>
      <Tag
        id={name}
        name={name}
        className={`w-full bg-white/5 border rounded-xl p-4 text-white placeholder-gray-500 outline-none transition
          focus:ring-2 focus:ring-violet-500 focus:border-violet-500
          ${error ? "border-red-500/70" : "border-white/10"}`}
        {...props}
      />
      {error && (
        <p className="mt-1.5 text-sm text-red-400 flex items-center gap-1">
          <AlertCircle size={14} />
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Efface l'erreur du champ dès que l'utilisateur corrige
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Échec de l'envoi");

      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
    }
  }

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
            <div className="relative h-[700px] rounded-3xl overflow-hidden">
              <img
                src="/image.png"
                alt="Support TechHome"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60"></div>

              <div className="relative z-10 h-full flex flex-col justify-center p-10">
                <h2 className="text-4xl font-bold text-white mb-6">
                  Nous sommes à votre écoute
                </h2>
                <p className="text-gray-200 text-lg mb-10 leading-relaxed">
                  TechHome vous accompagne dans toutes vos démarches :
                  recherche de technicien, problème technique ou assistance générale.
                </p>

                <div className="space-y-5">
                  <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl flex gap-4">
                    <Mail className="text-orange-400" />
                    <div>
                      <h3 className="font-semibold text-white">Email</h3>
                      <p className="text-gray-200">contact@techhome.com</p>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl flex gap-4">
                    <Phone className="text-orange-400" />
                    <div>
                      <h3 className="font-semibold text-white">Téléphone</h3>
                      <p className="text-gray-200">+237 693 890 809</p>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl flex gap-4">
                    <MapPin className="text-orange-400" />
                    <div>
                      <h3 className="font-semibold text-white">Adresse</h3>
                      <p className="text-gray-200">Bafoussam, Cameroun</p>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl flex gap-4">
                    <Clock className="text-orange-400" />
                    <div>
                      <h3 className="font-semibold text-white">Horaires</h3>
                      <p className="text-gray-200">Lundi - Samedi : 08h - 18h</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* FORM */}
            <div className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl shadow-xl border border-white/10">
              <h2 className="text-3xl font-bold mb-8 text-white">
                Envoyer un message
              </h2>

              {status === "success" ? (
                <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-8 text-center">
                  <CheckCircle className="mx-auto text-green-400 mb-4" size={40} />
                  <h3 className="text-xl font-bold text-white mb-2">Message envoyé !</h3>
                  <p className="text-gray-300 mb-6">
                    Merci de nous avoir contactés. Nous vous répondrons rapidement.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="text-violet-300 font-semibold hover:text-violet-200 transition"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                  <FormField
                    label="Nom complet"
                    name="name"
                    type="text"
                    placeholder="Votre nom"
                    value={form.name}
                    onChange={handleChange}
                    error={errors.name}
                  />

                  <FormField
                    label="Adresse email"
                    name="email"
                    type="email"
                    placeholder="vous@exemple.com"
                    value={form.email}
                    onChange={handleChange}
                    error={errors.email}
                  />

                  <FormField
                    label="Sujet"
                    name="subject"
                    type="text"
                    placeholder="Objet de votre message"
                    value={form.subject}
                    onChange={handleChange}
                    error={errors.subject}
                  />

                  <FormField
                    label="Message"
                    name="message"
                    as="textarea"
                    rows="5"
                    placeholder="Votre message..."
                    value={form.message}
                    onChange={handleChange}
                    error={errors.message}
                  />

                  {status === "error" && (
                    <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-center gap-2 text-red-300 text-sm">
                      <AlertCircle size={16} />
                      Une erreur est survenue. Merci de réessayer.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <Send size={18} />
                    {status === "submitting" ? "Envoi en cours..." : "Envoyer le message"}
                  </button>
                </form>
              )}
            </div>

          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 px-8 lg:px-16">
          <h2 className="text-4xl font-bold text-center mb-14 text-white">
            Questions fréquentes
          </h2>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                q: "Comment contacter un technicien ?",
                a: "Utilisez la page de recherche pour choisir un technicien et envoyer une demande.",
              },
              {
                q: "Le service est-il gratuit ?",
                a: "L'inscription est gratuite, vous payez uniquement les interventions.",
              },
              {
                q: "Les techniciens sont-ils vérifiés ?",
                a: "Oui, tous les profils sont vérifiés avant validation.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 shadow-sm"
              >
                <h3 className="font-bold text-white mb-2">{faq.q}</h3>
                <p className="text-gray-400">{faq.a}</p>
              </div>
            ))}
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