import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1F3EFF",
          50: "#EDF0FF",
          100: "#DCE3FF",
          200: "#B8C7FF",
          300: "#8FA6FF",
          400: "#5F7EFF",
          500: "#3A5BFF",
          600: "#1F3EFF",
          700: "#1730C9",
          800: "#1226A1",
          900: "#0D1B73",
        },
        accent: {
          DEFAULT: "#00D4FF",
          50: "#ECFDFF",
          100: "#D1FAFF",
          200: "#A8F0FF",
          300: "#73E4FF",
          400: "#2ED6FF",
          500: "#00D4FF",
          600: "#00B3DA",
          700: "#008DB0",
          800: "#006786",
          900: "#00485E",
        },
        dark: "#0B1220",
        "dark-secondary": "#111827",
        light: "#F6F8FB",
        surface: "#F1F4FA",
        ink: "#0F172A",
        muted: "#5B6676",
        whatsapp: "#25D366",
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        heading: ["var(--font-syne)"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
        "float": "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
