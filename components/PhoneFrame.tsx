"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-[min(78vw,336px)]"
    >
      {/* Reflected glow beneath the phone, like a museum plinth light */}
      <div
        aria-hidden
        className="absolute left-1/2 top-[62%] -z-10 h-40 w-56 -translate-x-1/2 rounded-full bg-bronze/20 blur-[70px]"
      />

      <motion.div
        animate={{ y: [0, -14, 0], rotate: [-0.35, 0.35, -0.35] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative"
      >
        {/* Chassis */}
        <div className="relative rounded-[3.1rem] bg-gradient-to-b from-[#2a2622] via-[#17140f] to-[#0d0b09] p-[3px] shadow-phone">
          <div className="rounded-[3rem] bg-black p-2.5">
            <div className="relative overflow-hidden rounded-[2.6rem] bg-black ring-1 ring-white/[0.04]">
              {/* Side buttons */}
              <span className="absolute -left-[3px] top-[112px] h-8 w-[3px] rounded-l bg-[#211d18]" />
              <span className="absolute -left-[3px] top-[156px] h-14 w-[3px] rounded-l bg-[#211d18]" />
              <span className="absolute -right-[3px] top-[140px] h-20 w-[3px] rounded-r bg-[#211d18]" />

              {/* Screen viewport — matches native 402x874 export ratio exactly */}
              <div className="relative aspect-[402/874] w-full overflow-hidden bg-[#0A0908]">
                {children}
              </div>

              {/* Dynamic island */}
              <div className="pointer-events-none absolute left-1/2 top-[10px] h-[22px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
