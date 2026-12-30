import { routing } from "@/i18n/routing";
import { localizedUrl } from "./absolute-url";
import { SITE_PAGES } from "./content";

// output: "export" refuses metadata routes without force-static.
export const dynamic = "force-static";

// One entry per page and locale, each listing every language version as an alternate.
export default function sitemap() {
  return SITE_PAGES.flatMap((page) => {
    const languages = Object.fromEntries(
      routing.locales.map((locale) => [
        locale,
        localizedUrl(page.href, locale),
      ]),
    );
    return routing.locales.map((locale) => ({
      url: languages[locale],
      alternates: { languages },
    }));
  });
}
