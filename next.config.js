const createNextIntlPlugin = require("next-intl/plugin");

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // Exports print-cv/index.html, so GitHub Pages serves /print-cv instead of a 404.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

module.exports = withNextIntl(nextConfig);
