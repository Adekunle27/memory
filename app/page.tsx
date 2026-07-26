"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import MuseumBackground from "@/components/MuseumBackground";
import Hero from "@/components/Hero";
import PhoneFrame from "@/components/PhoneFrame";
import PrototypeViewer from "@/components/PrototypeViewer";
import BronzePlaque from "@/components/BronzePlaque";

export default function Home() {
  const [index, setIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(false);

  return (
    <main className="relative min-h-screen">
      <MuseumBackground />

      <Hero
        onWatchWalkthrough={() => {
          setIndex(0);
          setAutoplay(true);
          document
            .getElementById("exhibit")
            ?.scrollIntoView({ behavior: "smooth", block: "center" });
        }}
      />

      <section
        id="exhibit"
        className="relative z-10 flex flex-col items-center px-6 pb-40 pt-10"
      >
        <PhoneFrame>
          <PrototypeViewer
            index={index}
            setIndex={setIndex}
            autoplay={autoplay}
            setAutoplay={setAutoplay}
          />
        </PhoneFrame>

        <BronzePlaque index={index} />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-6 max-w-xs text-center font-sans text-xs font-light leading-relaxed text-stone/70"
        >
          Use the guide below the frame to walk the halls — or let the
          curator lead the walkthrough for you.
        </motion.p>
      </section>

      <footer className="relative z-10 border-t border-bronze/15 px-6 py-14 text-center">
        <p className="font-display text-lg italic text-parchment/80">
          The Museum of Possible Lives
        </p>
        <p className="mx-auto mt-3 max-w-sm text-xs font-light leading-relaxed text-stone/60">
          A Flowstep prototype, exhibited. Every choice creates another
          version of you — this is where they live.
        </p>
      </footer>
    </main>
  );
}
