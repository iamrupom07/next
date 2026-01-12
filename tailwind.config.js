// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#0AA3E3", // MGI Blue
          light: "#4FC3F7",
          dark: "#0288D1",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#E53935", // MGI Red
          foreground: "#FFFFFF",
        },
        accent: {
          gold: "#F5B400",
          goldLight: "#FFCA28",
          DEFAULT: "#F5B400",
          foreground: "#111827",
        },
        neutral: {
          charcoal: "#1F2937",
          navy: "#0F2A44",
          offWhite: "#F5F7FA",
        },
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #0F2A44 0%, #0AA3E3 100%)",
        "overlay-gradient":
          "linear-gradient(180deg, rgba(15,42,68,0.8) 0%, rgba(10,163,227,0.6) 100%)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
