import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";

import { routing } from "./routing";

const loadMessages = async (namespace, locale) =>
  (await import(`../messages/${locale}/${namespace}.json`)).default;

// An explicit locale (getTranslations({ locale })) wins, so route handlers outside a locale tree work too.
export default getRequestConfig(
  async ({ locale: explicitLocale, requestLocale }) => {
    const requested = explicitLocale ?? (await requestLocale);
    const locale = hasLocale(routing.locales, requested)
      ? requested
      : routing.defaultLocale;

    const [common, home, cv] = await Promise.all([
      loadMessages("common", locale),
      loadMessages("home", locale),
      loadMessages("cv", locale),
    ]);

    return { locale, messages: { common, home, cv } };
  },
);
