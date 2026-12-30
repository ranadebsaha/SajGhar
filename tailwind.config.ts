import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FBF8F3",
        alabaster: "#FBF8F3",
        champagne: "#F3ECDF",
        burgundy: "#5A1824",
        sindoor: "#5A1824",
        burgundyDeep: "#3D0F18",
        roseGold: "#B8925A",
        gold: "#B8925A",
        // Darker antique gold for small text - #B8925A on ivory is only
        // ~2.9:1, this keeps the same hue at 5.9:1 (WCAG AA for body text)
        goldText: "#7A5A24",
        espresso: "#1F1917",
        ink: "#1F1917",
        taupe: "#6F6259",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 24px 48px -20px rgba(31, 25, 23, 0.35)",
        card: "0 10px 30px -14px rgba(31, 25, 23, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
