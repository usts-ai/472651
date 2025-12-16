import React from "react";
import { motion } from "framer-motion";

const links = [
  "Vision",
  "Parcours utilisateurs",
  "Prototypes",
  "Dashboard santé",
  "Méthodologie",
];

export const Header: React.FC = () => {
  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl bg-white/70 shadow-sm"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <motion.div
            className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-400 to-sky-400 shadow-lg shadow-emerald-400/40"
            whileHover={{ scale: 1.05, rotate: 3 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            <span className="text-sm font-semibold text-slate-900">
              UX
            </span>
          </motion.div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-[0.2em] text-slate-500 uppercase">
              Pulse
            </span>
            <span className="text-xs text-slate-400 md:text-sm">
              Studio d expérience santé
            </span>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-xs font-medium text-slate-600 md:flex md:text-sm">
          {links.map((link) => (
            <motion.a
              key={link}
              href="#"
              whileHover={{ y: -2, opacity: 1 }}
              className="relative cursor-pointer opacity-80 transition"
            >
              <span>{link}</span>
              <motion.span
                className="absolute left-0 top-full h-[2px] w-full origin-left bg-gradient-to-r from-emerald-400 to-sky-400"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              />
            </motion.a>
          ))}
        </nav>
        <motion.button
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.97, y: 0 }}
          className="hidden rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-slate-900/25 md:inline-flex md:text-sm"
        >
          Lancer un atelier UX
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.92 }}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-xs font-medium text-slate-700 shadow-sm md:hidden"
        >
          Menu
        </motion.button>
      </div>
    </motion.header>
  );
};

