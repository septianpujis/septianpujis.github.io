import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  locales: ["en", "id"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  localeDetection: false,
  localeCookie: false,
});

// Locales served under their own prefix; the default locale lives at the root.
export const PREFIXED_LOCALES = routing.locales.filter(
  (locale) => locale !== routing.defaultLocale,
);

const { getPathname } = createNavigation(routing);

const TRAILING_SLASH_PATTERN = /\/?$/;

// Matches next.config trailingSlash, so links and canonicals point at the exported folders.
export const localizedPath = (href, locale) =>
  getPathname({ href, locale }).replace(TRAILING_SLASH_PATTERN, "/");
