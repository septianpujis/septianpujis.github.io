import { toAbsoluteUrl } from "./absolute-url";
import { SITE_PAGES } from "./content";

// output: "export" refuses metadata routes without force-static.
export const dynamic = "force-static";

export default function sitemap() {
  return SITE_PAGES.map((page) => ({ url: toAbsoluteUrl(page.path) }));
}
