import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Co-primaries — values per official brand guide (CMYK-sourced, authoritative)
        coral: {
          DEFAULT: "#D16D67",
          50: "#FBF0EF",
          100: "#F5DBD9",
          300: "#E2A6A1",
          500: "#D16D67",
          700: "#A8534E",
          900: "#6E3633",
        },
        ink: {
          DEFAULT: "#283154",
          50: "#E8EAEF",
          300: "#7C84A0",
          500: "#283154",
          700: "#1B2139",
          900: "#10131F",
        },
        // Neutrals
        effervescent: "#E3E2DE",
        taupe: "#A7A59B",
        charcoal: "#36373C",
        // True minor accent — keep usage rare. Brand guide calls this "Autumn Sage."
        sage: {
          DEFAULT: "#6B8986",
          300: "#9FB7B5",
          700: "#4F6968",
        },
      },
      fontFamily: {
        display: ["var(--font-lora)", "Georgia", "serif"],
        headline: ["var(--font-aileron)", "Helvetica Neue", "Arial", "sans-serif"],
        body: ["var(--font-inter)", "Helvetica Neue", "Arial", "sans-serif"],
      },
      maxWidth: {
        prose: "680px",
        content: "1280px",
      },
      transitionTimingFunction: {
        calm: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      spacing: {
        section: "8rem",
        "section-sm": "5rem",
      },
    },
  },
  plugins: [],
};

export default config;
