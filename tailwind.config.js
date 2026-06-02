/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Single restrained palette: near-black base + one acid accent.
        ink: "#0a0a0a", // page base
        panel: "#101010", // raised surfaces / cards
        panel2: "#161616", // alternating section bg
        acid: "#C6F000", // the ONLY accent — electric lime
        bone: "#ece9e2", // warm off-white for body copy
      },
      fontFamily: {
        // Wired to CSS variables injected by next/font in app/layout.js
        display: ["var(--font-anton)", "Impact", "sans-serif"], // oversized headlines
        body: ["var(--font-archivo)", "system-ui", "sans-serif"], // UI + copy
        marker: ["var(--font-marker)", "cursive"], // graffiti / marker accents
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      keyframes: {
        // Continuous grain shimmer for the noise overlay.
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-5%, -5%)" },
          "30%": { transform: "translate(3%, -8%)" },
          "50%": { transform: "translate(-7%, 4%)" },
          "70%": { transform: "translate(5%, 6%)" },
          "90%": { transform: "translate(-3%, 2%)" },
        },
      },
      animation: {
        grain: "grain 8s steps(6) infinite",
      },
    },
  },
  plugins: [],
};
