"use client";

import { AnimatePresence, motion } from "framer-motion";
import { screens, totalScreens } from "@/lib/screens";

export default function BronzePlaque({ index }: { index: number }) {
  const current = screens[index];

  return (
    <div className="relative mx-auto mt-10 w-[min(90vw,420px)]">
      <div className="border-t border-bronze/25 pt-5 shadow-plaque">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <p className="font-mono text-[10px] uppercase tracking-widest2 text-bronze-bright/80">
              {current.room} &middot; {String(index + 1).padStart(2, "0")} /{" "}
              {String(totalScreens).padStart(2, "0")}
            </p>
            <h3 className="mt-2 font-display text-xl italic text-parchment md:text-2xl">
              {current.title}
            </h3>
            <p className="mx-auto mt-2 max-w-xs text-sm font-light leading-relaxed text-stone">
              {current.caption}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
