/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./component/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    colors: {
      transparent: "transparent",
      cream: "#F5F1DA",
      sand: "#E3DFC8",
      navy: "#00416D",
      apricot: "#F8BD7F",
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
