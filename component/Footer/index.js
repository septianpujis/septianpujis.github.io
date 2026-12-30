import { getLocale, getTranslations } from "next-intl/server";

import { CONTACT, PROFILE, SOCIAL_LINKS } from "@/app/content";
import { localizedPath } from "@/i18n/routing";
import { ButtonLink } from "../ButtonLink";
import { CONTAINER_CLASS, headingIdFor } from "../Section";

const HEADING_ID = headingIdFor(CONTACT.id);
const CURRENT_YEAR = new Date().getFullYear();
const PUBLISHED_SOCIAL_LINKS = SOCIAL_LINKS.filter((link) => link.href);
const TEXT_LINK_CLASS =
  "font-semibold underline decoration-lime decoration-2 underline-offset-4 hover:text-lime";

// The page ends on a wine band; focus outlines turn paper here.
export const Footer = async () => {
  const t = await getTranslations("common.footer");
  const cvHref = localizedPath(CONTACT.cvHref, await getLocale());

  return (
    <footer
      id={CONTACT.id}
      aria-labelledby={HEADING_ID}
      className="bg-wine text-paper [&_:focus-visible]:outline-paper"
    >
      <div className={`${CONTAINER_CLASS} pb-10 pt-20 md:pt-32`}>
        <h2
          id={HEADING_ID}
          className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl"
        >
          {t("text")}
        </h2>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-6 md:mt-12">
          {CONTACT.email && (
            <ButtonLink
              href={`mailto:${CONTACT.email}`}
              variant="light"
              size="lg"
            >
              {t("buttonLabel")}
            </ButtonLink>
          )}
          <a
            href={cvHref}
            className={`inline-block py-2 text-lg ${TEXT_LINK_CLASS}`}
          >
            {t("cvLinkLabel")}
          </a>
        </div>
        <div className="mt-20 flex flex-col-reverse gap-6 border-t border-paper/20 pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-28">
          <p className="text-sm text-paper/70">
            {`© ${CURRENT_YEAR} ${PROFILE.name}`}
          </p>
          <nav aria-label={t("socialLabel")}>
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {PUBLISHED_SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={TEXT_LINK_CLASS}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
};
