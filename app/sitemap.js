import { toAbsoluteUrl } from "./absolute-url";
import { CV_PATH, HOME_PATH } from "./content";

// output: "export" refuses metadata routes without force-static.
export const dynamic = "force-static";

const SITE_PATHS = [HOME_PATH, CV_PATH];

export default function sitemap() {
  return SITE_PATHS.map((path) => ({ url: toAbsoluteUrl(path) }));
}
