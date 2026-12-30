import { getLanguageOptions } from "@/i18n/languages";

export const LanguageSwitcher = async ({ href = "/" }) => {
  const { label, options } = await getLanguageOptions(href);
  const otherOptions = options.filter((option) => !option.isCurrent);

  return (
    <ul
      aria-label={label}
      className="flex gap-3 text-sm font-semibold print:hidden"
    >
      {otherOptions.map((option) => (
        <li key={option.locale}>
          <a
            href={option.href}
            hrefLang={option.locale}
            lang={option.locale}
            className="rounded underline underline-offset-4 hover:text-crimson"
          >
            {option.locale.toUpperCase()}
            <span className="sr-only"> {option.name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
};
