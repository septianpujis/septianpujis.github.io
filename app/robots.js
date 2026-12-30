import { SITE_URL, SITEMAP_PATH } from "./content";

// output: "export" refuses metadata routes without force-static.
export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL(SITEMAP_PATH, SITE_URL).href,
  };
}
