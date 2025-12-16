import React from "react";
import { motion } from "framer-motion";

const prototypes = [
  {
    title: "Onboarding patient rassurant",
    image:
      "https://images.pexels.com/photos/7578803/pexels-photo-7578803.jpeg?auto=compress&cs=tinysrgb&w=1200",
    tag: "Wireframes et maquettes",
  },
  {
    title: "Vue de suivi bien-être quotidien",
    image:
      "https://images.pexels.com/photos/7579827/pexels-photo-7579827.jpeg?auto=compress&cs=tinysrgb&w=1200",
    tag: "Dashboard patient",
  },
  {
    title: "Espace praticien simplifié",
    image:
      "https://images.pexels.com/photos/8376234/pexels-photo-8376234.jpeg?auto=compress&cs=tinysrgb&w=1200",
    tag: "Interface praticien",
  },
];

export const PrototypeStrip: React.FC = () => {
  return (
    <section className="relative py-8 md:py-10">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="mb-5 flex flex-col gap-2 md:mb-7 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 md:text-2xl">
              Une galerie de prototypes prêts à tester.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-500 md:text-base">
              Chaque maquette est conçue pour être testée rapidement auprès de
              profils patients et professionnels de santé, puis ajustée en
              quelques jours.
            </p>
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-700 md:text-[11px]">
            Prototypes interactifs haute fidélité
          </p>
        </div>
        <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-2 pt-1 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {prototypes.map((prototype, index) => (
            <motion.article
              key={prototype.title}
              className="group relative h-56 min-w-[240px] overflow-hidden rounded-3xl bg-slate-900 shadow-lg shadow-slate-900/40 md:h-64 md:min-w-0"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <img
                src={prototype.image}
                alt={prototype.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-90" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="inline-flex rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-100 backdrop-blur">
                  {prototype.tag}
                </p>
                <p className="mt-2 text-sm font-semibold text-white md:text-base">
                  {prototype.title}
                </p>
                <p className="mt-1 text-[11px] text-slate-200">
                  Pensé pour être cliqué, exploré et commenté en atelier.
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

