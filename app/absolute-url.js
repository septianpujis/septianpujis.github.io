import { localizedPath } from "@/i18n/routing";
import { SITE_URL } from "./content";

export const toAbsoluteUrl = (path) => new URL(path, SITE_URL).href;

// The full https:// address of one page in one language.
export const localizedUrl = (href, locale) =>
  toAbsoluteUrl(localizedPath(href, locale));
