import { toAbsoluteUrl } from "./absolute-url";
import { SITEMAP_PATH } from "./content";

// output: "export" refuses metadata routes without force-static.
export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: toAbsoluteUrl(SITEMAP_PATH),
  };
}
