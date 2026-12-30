import { getLocale, getTranslations } from "next-intl/server";

import { NAV, PROFILE } from "@/app/content";
import { localizedPath } from "@/i18n/routing";
import { ButtonLink } from "../ButtonLink";
import { LanguageMenu } from "../LanguageMenu";
import { CONTAINER_CLASS } from "../Section";

export const Navbar = async () => {
  const t = await getTranslations("common");
  const locale = await getLocale();

  return (
    <header className="border-b border-lime">
      <div className={`${CONTAINER_CLASS} flex h-16 items-center gap-8`}>
        <a href="#hero" className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-9 w-9 place-items-center rounded-lg bg-wine text-sm font-bold text-paper"
          >
            {PROFILE.monogram}
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-bold">{PROFILE.name}</span>
            <span className="hidden text-xs text-wine/80 sm:block">
              {t("profile.role")}
            </span>
          </span>
        </a>
        <nav aria-label={t("nav.label")} className="ml-auto hidden md:block">
          <ul className="flex gap-8 text-sm font-medium">
            {NAV.links.map((link) => (
              <li key={link.href}>
                <a
                  href={
                    link.isPage ? localizedPath(link.href, locale) : link.href
                  }
                  className="hover:underline"
                >
                  {t(`nav.${link.key}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-3 sm:gap-6 md:ml-0">
          <LanguageMenu />
          <ButtonLink href={NAV.ctaHref} size="sm">
            {t("nav.cta")}
          </ButtonLink>
        </div>
      </div>
    </header>
  );
};
