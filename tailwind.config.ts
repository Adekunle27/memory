import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#0A0908",
        ink: "#141210",
        panel: "#1B1815",
        bronze: {
          DEFAULT: "#B08D57",
          bright: "#D9BB86",
          dim: "#7A6440",
        },
        parchment: "#EDE6D8",
        stone: "#8C8377",
        ember: "#3A2E22",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      boxShadow: {
        phone:
          "0 60px 120px -30px rgba(0,0,0,0.85), 0 0 0 1px rgba(176,141,87,0.08)",
        plaque: "0 1px 0 rgba(217,187,134,0.15) inset",
      },
      backgroundImage: {
        vignette:
          "radial-gradient(ellipse 80% 60% at 50% 20%, rgba(176,141,87,0.06), transparent 60%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(-0.4deg)" },
          "50%": { transform: "translateY(-18px) rotate(0.4deg)" },
        },
        drift: {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(-40px,-60px,0)" },
        },
        glow: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        glow: "glow 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
