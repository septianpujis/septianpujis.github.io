const THEME_COLORS = require("./theme-colors");

const { WINE_RGB } = THEME_COLORS;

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
      paper: THEME_COLORS.paper,
      wine: `rgb(${WINE_RGB} / <alpha-value>)`,
      crimson: THEME_COLORS.crimson,
      teal: THEME_COLORS.teal,
      lime: THEME_COLORS.lime,
    },
    fontFamily: {
      sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
    },
    extend: {
      boxShadow: {
        // Wine-tinted, so a popup lifts off the paper without a grey smudge.
        card: `0 24px 48px -12px rgb(${WINE_RGB} / 0.45), 0 8px 16px -8px rgb(${WINE_RGB} / 0.3)`,
      },
      dropShadow: {
        // Follows the cut-out's outline, where a box shadow would draw a rectangle.
        cutout: [
          `0 20px 24px rgb(${WINE_RGB} / 0.35)`,
          `0 6px 8px rgb(${WINE_RGB} / 0.25)`,
        ],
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
