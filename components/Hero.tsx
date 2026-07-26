"use client";

import { motion } from "framer-motion";
import { ArrowDown, PlayCircle } from "lucide-react";

export default function Hero({
  onWatchWalkthrough,
}: {
  onWatchWalkthrough: () => void;
}) {
  return (
    <section className="relative z-10 flex min-h-[92vh] flex-col items-center justify-center px-6 pt-28 text-center">
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="mb-6 font-mono text-[11px] uppercase tracking-widest2 text-bronze-bright/70"
      >
        A Flowstep Exhibition
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl font-display text-[13vw] font-light leading-[0.98] tracking-tight text-parchment text-shadow-bronze sm:text-6xl md:text-7xl lg:text-8xl"
      >
        The Museum of
        <br />
        <span className="italic text-bronze-bright">Possible Lives</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8 max-w-md text-balance font-sans text-base font-light leading-relaxed text-stone md:text-lg"
      >
        Every choice creates another version of you.
        <br />
        Walk through the lives you never lived.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="mt-12 flex flex-col items-center gap-4 sm:flex-row"
      >
        <a
          href="#exhibit"
          className="group relative overflow-hidden border border-bronze/40 px-8 py-3 font-sans text-sm tracking-wide text-parchment transition-colors duration-500 hover:border-bronze-bright/70"
        >
          <span className="relative z-10">View Prototype</span>
          <span className="absolute inset-0 -translate-y-full bg-bronze/10 transition-transform duration-500 ease-out group-hover:translate-y-0" />
        </a>
        <button
          onClick={onWatchWalkthrough}
          className="group flex items-center gap-2 px-6 py-3 font-sans text-sm tracking-wide text-stone transition-colors duration-300 hover:text-bronze-bright"
        >
          <PlayCircle
            size={16}
            strokeWidth={1.5}
            className="transition-transform duration-300 group-hover:scale-110"
          />
          Watch Walkthrough
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-stone/60"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest2">
          Enter the gallery
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} strokeWidth={1.25} />
        </motion.span>
      </motion.div>
    </section>
  );
}
