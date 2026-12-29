/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./component/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    colors: {
      transparent: "transparent",
      paper: "#F7F9F1",
      wine: "#6E1A37",
      crimson: "#AE2448",
      teal: "#72BAA9",
      lime: "#D5E7B5",
    },
    fontFamily: {
      sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
    },
    extend: {
      fontSize: {
        display: [
          "clamp(3.5rem, 11vw, 8rem)",
          { lineHeight: "0.9", letterSpacing: "-0.03em" },
        ],
      },
    },
  },
  plugins: [],
};
