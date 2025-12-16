import React from "react";
import { motion } from "framer-motion";

const journeys = [
  {
    title: "Parcours patient",
    subtitle: "Du symptôme au suivi à long terme.",
    steps: [
      "Compréhension du besoin et rassurance immédiate.",
      "Guidage pas à pas de la prise de rendez-vous.",
      "Préparation à la consultation et résumé personnalisé.",
    ],
    badge: "Interface utilisateur",
  },
  {
    title: "Parcours praticien",
    subtitle: "Un cockpit clair pour chaque journée de consultation.",
    steps: [
      "Vue agenda simplifiée et synchronisée.",
      "Accès rapide aux dossiers patients essentiels.",
      "Synthèse des retours patients après chaque rendez-vous.",
    ],
    badge: "Backoffice santé",
  },
  {
    title: "Parcours administration",
    subtitle: "Pilotage global de l application et des usages.",
    steps: [
      "Suivi des comptes et droits utilisateurs.",
      "Analyse des données de santé agrégées et anonymisées.",
      "Envoi ciblé de notifications et messages clés.",
    ],
    badge: "Portail d administration",
  },
];

export const UserJourneysSection: React.FC = () => {
  return (
    <section className="relative py-8 md:py-12">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 md:mb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 md:text-2xl">
              Trois parcours, une seule expérience fluide.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-500 md:text-base">
              Nous co-concevons les parcours patient, praticien et administration
              pour garantir une continuité de bout en bout, sans rupture d
              expérience.
            </p>
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-700 md:text-[11px]">
            Parcours utilisateurs et scénarios clés
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {journeys.map((journey, index) => (
            <motion.article
              key={journey.title}
              className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white/90 p-4 shadow-md shadow-slate-200/70 backdrop-blur-sm md:p-5"
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              whileHover={{ y: -6, scale: 1.01 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-b from-emerald-50/0 via-sky-50/0 to-emerald-50/80 opacity-0 transition group-hover:opacity-80"
                aria-hidden="true"
              />
              <div className="relative flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900 md:text-base">
                    {journey.title}
                  </h3>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700">
                    {journey.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-500 md:text-sm">
                  {journey.subtitle}
                </p>
                <ul className="space-y-2 text-xs text-slate-600 md:text-sm">
                  {journey.steps.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2 leading-snug"
                    >
                      <span className="mt-[5px] h-1.5 w-1.5 rounded-full bg-gradient-to-tr from-emerald-400 to-sky-400" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
                <motion.div
                  className="mt-3 flex items-center justify-between text-[11px] text-slate-500"
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.4, delay: 0.15 + index * 0.06 }}
                >
                  <span>Wireframes, prototypes et tests intégrés.</span>
                  <span className="font-semibold text-emerald-700">
                    Sprint UX
                  </span>
                </motion.div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

