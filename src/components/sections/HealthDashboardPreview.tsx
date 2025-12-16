import React from "react";
import { motion } from "framer-motion";

const moodData = [62, 74, 69, 80, 77, 84, 91];
const sleepData = [5.2, 6.1, 6.8, 7.3, 6.9, 7.5, 7.8];
const days = ["L", "M", "M", "J", "V", "S", "D"];

export const HealthDashboardPreview: React.FC = () => {
  const maxMood = 100;
  const maxSleep = 8;

  return (
    <section className="relative py-8 md:py-12">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 md:mb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 md:text-2xl">
              Un aperçu du dashboard santé que voient vos utilisateurs.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-500 md:text-base">
              Une visualisation douce et apaisante, adaptée à des personnes
              souvent stressées ou fatiguées, qui met en avant les tendances
              plutôt que la performance brute.
            </p>
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-700 md:text-[11px]">
            Dashboard bien-être et usage
          </p>
        </div>
        <motion.div
          className="relative overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-br from-emerald-50 via-sky-50 to-indigo-50 p-4 shadow-xl shadow-emerald-200/40 md:p-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex flex-col gap-6 md:flex-row md:gap-8">
            <div className="flex-1 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
                    Score bien-être global
                  </p>
                  <p className="mt-1 text-3xl font-semibold text-slate-900 md:text-4xl">
                    82
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Stable cette semaine, en progression sur le mois.
                  </p>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-white/80 px-3 py-2 text-xs text-slate-700 shadow-sm shadow-slate-200/70 backdrop-blur">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-[11px] font-semibold text-emerald-700">
                    +
                  </span>
                  <div>
                    <p className="font-semibold">+12 points</p>
                    <p className="text-[11px] text-slate-500">
                      Après ajustement du parcours patient.
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-2 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Adhésion aux rappels de rendez-vous</span>
                  <span className="font-semibold text-emerald-700">78%</span>
                </div>
                <motion.div
                  className="h-1.5 w-full overflow-hidden rounded-full bg-emerald-100"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  style={{ originX: 0 }}
                >
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-emerald-400 to-sky-400" />
                </motion.div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Compréhension du parcours de soins</span>
                  <span className="font-semibold text-emerald-700">92%</span>
                </div>
                <motion.div
                  className="h-1.5 w-full overflow-hidden rounded-full bg-sky-100"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                  style={{ originX: 0 }}
                >
                  <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-sky-400 to-indigo-400" />
                </motion.div>
              </div>
            </div>
            <div className="flex-1 space-y-5">
              <div className="rounded-2xl bg-white/90 p-3 shadow-sm shadow-slate-200 md:p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Humeur quotidienne
                  </p>
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700">
                    Vue patient
                  </span>
                </div>
                <div className="mt-3 flex h-28 items-end gap-1.5 md:h-32">
                  {moodData.map((value, index) => (
                    <motion.div
                      key={index}
                      className="flex-1 rounded-full bg-gradient-to-t from-emerald-400 to-sky-400"
                      style={{ height: `${(value / maxMood) * 100}%` }}
                      initial={{ scaleY: 0, opacity: 0 }}
                      whileInView={{ scaleY: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.5, delay: index * 0.04 }}
                    />
                  ))}
                </div>
                <div className="mt-2 flex justify-between text-[10px] text-slate-400">
                  {days.map((day) => (
                    <span key={day}>{day}</span>
                  ))}
                </div>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-2xl bg-white/90 p-3 shadow-sm shadow-slate-200 md:p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Sommeil moyen
                  </p>
                  <div className="mt-3 flex h-16 items-end gap-1.5">
                    {sleepData.map((value, index) => (
                      <motion.div
                        key={index}
                        className="flex-1 rounded-full bg-gradient-to-t from-indigo-400 to-sky-400"
                        style={{ height: `${(value / maxSleep) * 100}%` }}
                        initial={{ scaleY: 0, opacity: 0 }}
                        whileInView={{ scaleY: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 0.5, delay: index * 0.04 }}
                      />
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    Objectif de sommeil atteint 5 jours sur 7.
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-900 p-3 text-slate-100 shadow-md shadow-slate-900/40 md:p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200">
                    Côté administration
                  </p>
                  <p className="mt-2 text-sm font-semibold">
                    Vue consolidée des usages et retours utilisateurs.
                  </p>
                  <p className="mt-2 text-xs text-slate-300">
                    Nous créons également un espace d administration où vos équipes
                    produit suivent les taux de complétion, les écrans bloquants et
                    les retours issus des tests utilisateurs.
                  </p>
                  <div className="mt-3 flex gap-2 text-[11px]">
                    <span className="rounded-full bg-emerald-500/20 px-2 py-1 text-emerald-100">
                      NPS +18
                    </span>
                    <span className="rounded-full bg-sky-500/20 px-2 py-1 text-sky-100">
                      Adhésion +27%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

