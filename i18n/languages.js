import { getLocale, getTranslations } from "next-intl/server";

import { localizedPath, routing } from "./routing";

// Each language is its own static page, so every option is a plain link.
export const getLanguageOptions = async (href) => {
  const locale = await getLocale();
  const t = await getTranslations("common.languageSwitcher");

  return {
    label: t("label"),
    locale,
    options: routing.locales.map((option) => ({
      locale: option,
      href: localizedPath(href, option),
      name: t(`names.${option}`),
      isCurrent: option === locale,
    })),
  };
};
