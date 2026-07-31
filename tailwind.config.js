/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          deep: "rgb(var(--forest-deep) / <alpha-value>)",
          DEFAULT: "rgb(var(--forest) / <alpha-value>)",
        },
        emerald: "rgb(var(--emerald) / <alpha-value>)",
        gold: {
          bright: "rgb(var(--gold-bright) / <alpha-value>)",
          DEFAULT: "rgb(var(--gold) / <alpha-value>)",
          dark: "rgb(var(--gold-dark) / <alpha-value>)",
        },
        ivory: "rgb(var(--ivory) / <alpha-value>)",
        cream: "rgb(var(--cream) / <alpha-value>)",
        sage: "rgb(var(--sage) / <alpha-value>)",
      },
      fontFamily: {
        serif: ["var(--font-serif)"],
        display: ["var(--font-display)"],
        sans: ["var(--font-sans)"],
        devanagari: ["var(--font-devanagari)"],
        playwrite: ["var(--font-playwrite)"],
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        ".hairline": {
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(201, 162, 75, 0.7), transparent)",
        },
        ".paper-texture": {
          "background-image":
            "radial-gradient(rgba(201, 162, 75, 0.1) 1px, transparent 1px), radial-gradient(rgba(201, 162, 75, 0.06) 1px, transparent 1px)",
          "background-size": "24px 24px, 40px 40px",
          "background-position": "0 0, 12px 20px",
        },
        ".forest-bg": {
          background: "transparent",
          position: "relative",
        },
        ".glass-effect": {
          "will-change": "transform",
          "backface-visibility": "hidden",
          "-webkit-backface-visibility": "hidden",
          translate: "0 0",
        },
      });
    },
  ],
};
