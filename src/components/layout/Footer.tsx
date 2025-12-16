import React from "react";
import { motion } from "framer-motion";

const footerLinks = [
  "Mentions légales",
  "Politique de confidentialité",
  "Charte éthique santé",
];

const socialLinks = ["Dribbble", "Behance", "LinkedIn"];

export const Footer: React.FC = () => {
  return (
    <footer className="relative mt-12 border-t border-slate-200/60 bg-white/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-6 lg:px-8">
        <div className="space-y-3">
          <motion.div
            className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
          >
            Expérience santé centrée sur l humain
          </motion.div>
          <h3 className="text-lg font-semibold text-slate-900 md:text-xl">
            Construisons ensemble la prochaine version de votre application santé.
          </h3>
          <p className="max-w-md text-sm text-slate-500 md:text-base">
            Parcours utilisateurs, maquettes haute fidélité, tests utilisateurs et
            itérations rapides pour sécuriser vos décisions produit.
          </p>
        </div>
        <div className="flex flex-col gap-6 md:items-end">
          <div className="flex flex-wrap gap-3 text-xs text-slate-500 md:text-sm">
            {footerLinks.map((item) => (
              <motion.button
                key={item}
                whileHover={{ y: -2, color: "#0f172a" }}
                whileTap={{ scale: 0.97 }}
                className="rounded-full border border-transparent px-3 py-1 transition hover:border-slate-200 hover:bg-slate-50"
              >
                {item}
              </motion.button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            {socialLinks.map((item, index) => (
              <motion.a
                key={item}
                href="#"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-[10px] font-semibold uppercase tracking-[0.1em] text-white shadow-md shadow-slate-900/30"
              >
                {item.charAt(0)}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
      <motion.div
        className="pointer-events-none absolute inset-x-0 -top-10 mx-auto h-16 max-w-xl rounded-full bg-gradient-to-r from-emerald-300/30 via-sky-300/30 to-indigo-300/30 blur-3xl"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, delay: 0.2 }}
      />
    </footer>
  );
};

