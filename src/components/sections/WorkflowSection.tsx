import React from "react";
import { motion } from "framer-motion";

const steps = [
  {
    title: "Analyse des besoins utilisateurs",
    detail:
      "Entretiens, questionnaires et observation des usages actuels de l application.",
    pill: "Recherche utilisateur",
  },
  {
    title: "Wireframes et parcours scénarisés",
    detail:
      "Cartographie des parcours patient, praticien et administration, écrans clés et points de friction.",
    pill: "Architecture d information",
  },
  {
    title: "Maquettes interactives haute fidélité",
    detail:
      "Création de prototypes animés, testables en atelier et à distance.",
    pill: "Design UI animé",
  },
  {
    title: "Tests utilisateurs et itérations",
    detail:
      "Sessions rapides de test, recueil des retours et ajustements continus.",
    pill: "Amélioration continue",
  },
];

export const WorkflowSection: React.FC = () => {
  return (
    <section className="relative py-8 md:py-12">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 md:mb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 md:text-2xl">
              Un flux de travail UX pensé pour la santé.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-500 md:text-base">
              Nous combinons méthodologie de recherche utilisateur et design
              d interface pour sécuriser chaque étape avant développement.
            </p>
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-700 md:text-[11px]">
            Atelier, prototype, test, amélioration
          </p>
        </div>
        <div className="relative">
          <motion.div
            className="pointer-events-none absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-300 via-sky-300 to-indigo-300 md:left-1/2"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8 }}
            style={{ originY: 0 }}
          />
          <div className="space-y-5 md:space-y-6">
            {steps.map((step, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={step.title}
                  className={`flex flex-col gap-3 md:items-center ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                >
                  <div
                    className={`hidden w-1/2 md:block ${
                      isLeft ? "pr-10 text-right" : "pl-10 text-left"
                    }`}
                  >
                    <p className="inline-flex rounded-full bg-slate-900 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-50">
                      Étape {index + 1}
                    </p>
                  </div>
                  <div className="relative flex-1">
                    <div className="absolute left-4 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md shadow-emerald-200 md:left-1/2 md:-translate-x-1/2">
                      <span className="text-xs font-semibold text-emerald-700">
                        {index + 1}
                      </span>
                    </div>
                  </div>
                  <motion.article
                    className="relative flex-1 rounded-3xl border border-slate-100 bg-white/95 p-4 shadow-md shadow-slate-200/80 backdrop-blur-sm md:max-w-md"
                    whileHover={{ y: -4, scale: 1.01 }}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      {step.pill}
                    </p>
                    <h3 className="mt-2 text-sm font-semibold text-slate-900 md:text-base">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-500 md:text-sm">
                      {step.detail}
                    </p>
                    <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                      <span>Inclut des sessions de co-conception avec vos équipes.</span>
                      <span className="rounded-full bg-emerald-50 px-2 py-1 text-emerald-700">
                        Sprint UX
                      </span>
                    </div>
                  </motion.article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

