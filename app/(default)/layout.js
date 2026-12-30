import { setRequestLocale } from "next-intl/server";

import { LocaleDocument } from "@/component";
import { buildMetadata } from "@/i18n/metadata";
import { routing } from "@/i18n/routing";

const LOCALE = routing.defaultLocale;

// The default locale is served at the root, without a prefix (static export has no middleware).
export const generateMetadata = () => buildMetadata({ locale: LOCALE });

export default function DefaultLocaleLayout({ children }) {
  setRequestLocale(LOCALE);

  return <LocaleDocument locale={LOCALE}>{children}</LocaleDocument>;
}
