import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0f1721",
        mist: "#f3f7fb",
        ocean: "#176b87",
        leaf: "#2f8f69",
        gold: "#c7963b",
        blush: "#f9ece4",
        sun: "#f7931e"
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"]
      },
      boxShadow: {
        soft: "0 18px 60px rgba(15, 23, 33, 0.08)",
        glass: "0 14px 44px rgba(15, 23, 33, 0.1)"
      },
      backgroundImage: {
        mesh:
          "radial-gradient(circle at top left, rgba(199, 150, 59, 0.22), transparent 28%), radial-gradient(circle at top right, rgba(47, 143, 105, 0.18), transparent 32%), linear-gradient(135deg, rgba(15, 23, 33, 0.95), rgba(23, 107, 135, 0.88))"
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulseSoft: "pulseSoft 5s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.7", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.04)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
