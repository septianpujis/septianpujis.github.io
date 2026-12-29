const WINE_RGB = "110 26 55";

/** @type {import('tailwindcss').Config} */
module.exports = {
  // hover: styles only apply on devices that can hover, so a tap never leaves a card scaled up.
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./component/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    colors: {
      transparent: "transparent",
      paper: "#F7F9F1",
      wine: `rgb(${WINE_RGB} / <alpha-value>)`,
      crimson: "#AE2448",
      teal: "#72BAA9",
      lime: "#D5E7B5",
    },
    fontFamily: {
      sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
    },
    extend: {
      boxShadow: {
        // Wine-tinted, so the photo card lifts off the paper without a grey smudge.
        card: `0 24px 48px -12px rgb(${WINE_RGB} / 0.45), 0 8px 16px -8px rgb(${WINE_RGB} / 0.3)`,
      },
      fontSize: {
        display: [
          "clamp(3.5rem, 7vw, 6rem)",
          { lineHeight: "0.95", letterSpacing: "-0.03em" },
        ],
      },
    },
  },
  plugins: [],
};
