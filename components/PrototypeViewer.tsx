"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { screens, totalScreens } from "@/lib/screens";

const AUTOPLAY_MS = 4200;

export default function PrototypeViewer({
  index,
  setIndex,
  autoplay,
  setAutoplay,
}: {
  index: number;
  setIndex: (i: number) => void;
  autoplay: boolean;
  setAutoplay: (v: boolean) => void;
}) {
  const [direction, setDirection] = useState(1);
  const viewportRef = useRef<HTMLDivElement>(null);
  const current = screens[index];

  const goTo = (next: number, dir: number) => {
    setDirection(dir);
    setIndex((next + totalScreens) % totalScreens);
  };

  const advance = () => {
    if (index === totalScreens - 1) {
      goTo(0, 1);
    } else {
      goTo(index + 1, 1);
    }
  };

  const retreat = () => {
    setAutoplay(false);
    goTo(index - 1, -1);
  };

  const handleForward = () => {
    setAutoplay(false);
    advance();
  };

  // Reset scroll position on every screen change
  useEffect(() => {
    if (viewportRef.current) viewportRef.current.scrollTop = 0;
  }, [index]);

  // Autoplay loop, driven by the Hero's "Watch Walkthrough" button
  useEffect(() => {
    if (!autoplay) return;
    const id = window.setInterval(() => {
      advance();
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay, index]);

  const isLast = index === totalScreens - 1;

  return (
    <div className="relative h-full w-full">
      <div
        ref={viewportRef}
        className="no-scrollbar relative h-full w-full overflow-y-auto overflow-x-hidden bg-[#0A0908]"
      >
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={current.id}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 28 : -28, scale: 1.01 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: direction > 0 ? -20 : 20, scale: 0.995 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src={current.src}
              alt={`${current.room} — ${current.title}`}
              width={current.width}
              height={current.height}
              priority={index === 0}
              className="block w-full h-auto select-none"
              draggable={false}
            />
          </motion.div>
        </AnimatePresence>

        {/* Gentle cue that a screen scrolls further, matching real app behaviour */}
        {current.height > 874 && (
          <div className="pointer-events-none sticky bottom-0 left-0 h-10 w-full bg-gradient-to-t from-[#0A0908] to-transparent" />
        )}
      </div>

      {/* Guided-tour control bar — a museum audio-guide, not app chrome */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
        <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-bronze/25 bg-black/55 px-3 py-1.5 backdrop-blur-md">
          <button
            aria-label="Previous exhibit"
            onClick={retreat}
            className="rounded-full p-1 text-parchment/70 transition-colors hover:text-bronze-bright"
          >
            <ChevronLeft size={15} strokeWidth={1.5} />
          </button>

          <div className="flex items-center gap-[5px]">
            {screens.map((s, i) => (
              <button
                key={s.id}
                aria-label={`Go to ${s.title}`}
                onClick={() => {
                  setAutoplay(false);
                  goTo(i, i > index ? 1 : -1);
                }}
                className="h-[5px] rounded-full transition-all duration-300"
                style={{
                  width: i === index ? "14px" : "5px",
                  background:
                    i === index
                      ? "rgba(217,187,134,0.95)"
                      : "rgba(237,230,216,0.25)",
                }}
              />
            ))}
          </div>

          <button
            aria-label={isLast ? "Restart the visit" : "Next exhibit"}
            onClick={handleForward}
            className="rounded-full p-1 text-parchment/70 transition-colors hover:text-bronze-bright"
          >
            {isLast ? (
              <RotateCcw size={14} strokeWidth={1.5} />
            ) : (
              <ChevronRight size={15} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {autoplay && (
        <div className="pointer-events-none absolute right-3 top-3 rounded-full border border-bronze-bright/40 bg-black/50 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest2 text-bronze-bright">
          Walkthrough
        </div>
      )}
    </div>
  );
}
