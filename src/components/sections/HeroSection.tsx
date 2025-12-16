import React from "react";
import { motion } from "framer-motion";

const heroImage =
  "https://images.pexels.com/photos/6129680/pexels-photo-6129680.jpeg?auto=compress&cs=tinysrgb&w=1200";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-24 pb-10 md:pt-28 md:pb-16">
      <motion.div
        className="pointer-events-none absolute inset-x-[-30%] top-[-20%] h-80 bg-gradient-to-br from-emerald-200/80 via-sky-200/70 to-indigo-200/80 blur-3xl"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 md:flex-row md:items-center md:gap-14 md:px-6 lg:px-8">
        <div className="flex-1 space-y-6">
          <motion.div
            className="inline-flex items-center gap-2 rounded-full bg-emerald-50/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-700 md:text-xs"
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Application santé nouvelle génération
          </motion.div>
          <motion.h1
            className="text-balance text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl md:text-5xl"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            Une expérience santé fluide, rassurante et profondément humaine.
          </motion.h1>
          <motion.p
            className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            Nous transformons les besoins des utilisateurs en parcours clairs,
            engageants et accessibles. De l analyse des usages aux maquettes haute
            fidélité, chaque écran est pensé pour réduire le stress et augmenter
            l adhésion à votre application santé.
          </motion.p>
          <motion.div
            className="flex flex-wrap items-center gap-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            <motion.button
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97, y: 0 }}
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/30"
            >
              Explorer le prototype patient
            </motion.button>
            <motion.button
              whileHover={{ y: -1, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/70 px-5 py-2.5 text-sm font-semibold text-slate-700 backdrop-blur"
            >
              Découvrir le parcours admin
            </motion.button>
          </motion.div>
          <motion.div
            className="grid grid-cols-2 gap-4 pt-4 md:flex md:flex-wrap md:gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="space-y-1">
              <div className="text-xl font-semibold text-slate-900 md:text-2xl">
                92%
              </div>
              <p className="text-xs text-slate-500">
                de compréhension en moyenne des parcours après refonte UX.
              </p>
            </div>
            <div className="space-y-1">
              <div className="text-xl font-semibold text-slate-900 md:text-2xl">
                -37%
              </div>
              <p className="text-xs text-slate-500">
                de temps passé sur les écrans critiques de prise de rendez-vous.
              </p>
            </div>
            <div className="col-span-2 space-y-1 md:col-auto">
              <div className="text-xl font-semibold text-slate-900 md:text-2xl">
                +48 pts
              </div>
              <p className="text-xs text-slate-500">
                de hausse du score de satisfaction après tests utilisateurs.
              </p>
            </div>
          </motion.div>
        </div>
        <motion.div
          className="relative flex flex-1 items-center justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <motion.div
            className="relative h-[260px] w-full max-w-xs overflow-hidden rounded-3xl bg-white shadow-2xl shadow-emerald-500/20 ring-1 ring-slate-100 md:h-[320px] md:max-w-sm"
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 200, damping: 22 }}
          >
            <img
              src={heroImage}
              alt="Interface de santé moderne"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 text-left">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-200">
                Prototype patient
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                Un suivi de santé continu, compréhensible au premier regard.
              </p>
            </div>
          </motion.div>
          <motion.div
            className="absolute -left-2 -bottom-4 w-32 rounded-2xl bg-white/90 p-3 text-left shadow-lg shadow-sky-500/20 backdrop-blur sm:-left-6 sm:w-40"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-600">
              Score bien-être
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-900">82 / 100</p>
            <p className="mt-1 text-[10px] text-slate-500">
              Synthèse visuelle issue des données patients.
            </p>
          </motion.div>
          <motion.div
            className="absolute -right-1 top-2 w-28 rounded-2xl bg-gradient-to-br from-emerald-400 to-sky-400 p-[1px] shadow-lg shadow-emerald-500/40 sm:-right-4 sm:w-32"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <div className="rounded-2xl bg-slate-950 px-3 py-2 text-left">
              <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-emerald-200">
                Tests utilisateurs
              </p>
              <p className="mt-1 text-[11px] font-semibold text-white">
                4 sprints de test intégrés au projet.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

