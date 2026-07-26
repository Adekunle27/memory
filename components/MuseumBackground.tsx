"use client";

import { useEffect, useRef } from "react";

/**
 * Ambient gallery atmosphere: floating dust motes on a canvas, two slow
 * warm spotlights that drift independently of scroll, and a fixed vignette.
 * Everything here is intentionally quiet — the phone stays the hero.
 */
export default function MuseumBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotARef = useRef<HTMLDivElement>(null);
  const spotBRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const count = width < 640 ? 28 : 60;
    const motes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.3,
      speed: Math.random() * 0.15 + 0.03,
      drift: (Math.random() - 0.5) * 0.12,
      alpha: Math.random() * 0.35 + 0.08,
      phase: Math.random() * Math.PI * 2,
    }));

    let raf = 0;
    let t = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      t += 0.01;
      for (const m of motes) {
        m.y -= m.speed;
        m.x += m.drift + Math.sin(t + m.phase) * 0.06;
        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;

        const flicker = 0.6 + 0.4 * Math.sin(t * 1.3 + m.phase);
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(217, 187, 134, ${m.alpha * flicker})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(render);
    };

    if (!reduceMotion) {
      raf = requestAnimationFrame(render);
    } else {
      render();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Slow independent spotlight drift + very light parallax on scroll.
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    let raf = 0;
    let t = 0;
    const animate = () => {
      t += 0.0016;
      const ax = 50 + Math.sin(t) * 18;
      const ay = 18 + Math.cos(t * 0.8) * 6;
      const bx = 50 + Math.cos(t * 0.7 + 2) * 22;
      const by = 70 + Math.sin(t * 0.5 + 1) * 8;
      if (spotARef.current) {
        spotARef.current.style.transform = `translate3d(${ax - 50}%, ${
          ay - 18
        }%, 0)`;
      }
      if (spotBRef.current) {
        spotBRef.current.style.transform = `translate3d(${bx - 50}%, ${
          by - 70
        }%, 0)`;
      }
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-void"
    >
      {/* Base gradient wash — matte, not glossy */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 0%, #16130F 0%, #0A0908 55%, #060504 100%)",
        }}
      />

      {/* Two slow warm spotlights, like gallery ceiling fixtures */}
      <div
        ref={spotARef}
        className="absolute left-1/2 top-0 h-[70vh] w-[70vh] -translate-x-1/2 rounded-full opacity-[0.16] blur-[90px]"
        style={{
          background:
            "radial-gradient(circle, rgba(217,187,134,0.9) 0%, rgba(176,141,87,0.25) 45%, transparent 75%)",
        }}
      />
      <div
        ref={spotBRef}
        className="absolute left-1/2 top-1/2 h-[55vh] w-[55vh] -translate-x-1/2 rounded-full opacity-[0.10] blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, rgba(176,141,87,0.8) 0%, transparent 70%)",
        }}
      />

      {/* Dust particles */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 50%, transparent 45%, rgba(0,0,0,0.55) 100%)",
        }}
      />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/80 to-transparent" />
    </div>
  );
}
