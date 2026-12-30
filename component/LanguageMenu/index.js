import { getLanguageOptions } from "@/i18n/languages";

import { LanguagePopup } from "./LanguagePopup";

export const LanguageMenu = async ({ href = "/" }) => {
  const { label, locale, options } = await getLanguageOptions(href);

  return <LanguagePopup label={label} locale={locale} options={options} />;
};
