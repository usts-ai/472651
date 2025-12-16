import React from "react";
import { motion } from "framer-motion";

const kpis = [
  {
    label: "Entretiens patients et soignants",
    value: "48",
    detail: "entretiens qualitatifs réalisés sur 3 profils d utilisateurs.",
  },
  {
    label: "Temps moyen de prise de rendez-vous",
    value: "-42%",
    detail: "de réduction du temps de complétion perçu.",
  },
  {
    label: "Parcours cartographiés",
    value: "6",
    detail: "parcours clés combinant patient, praticien et support.",
  },
  {
    label: "Tests de maquettes haute fidélité",
    value: "3",
    detail: "boucles de test-utilisateur intégrées avant développement.",
  },
];

export const KpiSection: React.FC = () => {
  return (
    <section className="relative py-8 md:py-10">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 md:mb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 md:text-2xl">
              Des indicateurs clairs pour piloter l expérience.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-500 md:text-base">
              Nous construisons des dashboards visuels lisibles au premier regard,
              reliés à des objectifs précis : réduction du stress, fluidité,
              compréhension des étapes critiques.
            </p>
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-600 md:text-[11px]">
            Vue synthétique patient et administration
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {kpis.map((item, index) => (
            <motion.div
              key={item.label}
              className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white/90 p-3 shadow-sm shadow-slate-200/60 backdrop-blur-sm md:p-4"
              initial={{ y: 16, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              whileHover={{ y: -4, scale: 1.01 }}
            >
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold text-slate-500">
                  {item.label}
                </p>
                <span className="h-6 w-6 rounded-full bg-gradient-to-tr from-emerald-400 to-sky-400 opacity-80" />
              </div>
              <p className="mt-2 text-xl font-semibold text-slate-900 md:text-2xl">
                {item.value}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-slate-500">
                {item.detail}
              </p>
              <motion.div
                className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.7, delay: 0.15 + index * 0.05 }}
                style={{ originX: 0 }}
              >
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-emerald-400 to-sky-400" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

