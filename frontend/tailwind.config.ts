import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          50: "#f0f0f5",
          100: "#d9dae3",
          200: "#b3b5c7",
          300: "#8d90ab",
          400: "#676b8f",
          500: "#414673",
          600: "#2a2e4e",
          700: "#1f2238",
          800: "#151722",
          900: "#0f1117",
          950: "#0a0c10",
        },
        up: "#22c55e",
        down: "#ef4444",
        accent: "#3b82f6",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
