import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#080d2b", deep: "#070b24", midnight: "#111b3c", panel: "#101b41",
        electric: "#149bff", cyan: "#35c9f5", quiet: "#b5c4db",
      },
      fontFamily: { sans: ["Poppins", "Inter", "Arial", "sans-serif"] },
      boxShadow: { blue: "0 18px 54px rgba(0, 129, 255, 0.22)", subtle: "0 22px 65px rgba(1, 5, 25, 0.32)" },
      animation: { "float-slow": "float-slow 7s ease-in-out infinite" },
      keyframes: { "float-slow": { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } } }
    }
  },
  plugins: []
} satisfies Config;
