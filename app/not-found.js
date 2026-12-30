import { getTranslations } from "next-intl/server";

import { HOME_HREF } from "@/app/content";
import { ButtonLink, CONTAINER_CLASS, LocaleDocument } from "@/component";
import { routing } from "@/i18n/routing";

const LOCALE = routing.defaultLocale;

const getNotFoundTranslations = () =>
  getTranslations({ locale: LOCALE, namespace: "common.notFound" });

// Static hosting serves one 404.html for every locale, so it uses the default language.
export const generateMetadata = async () => {
  const t = await getNotFoundTranslations();

  return { title: t("title") };
};

// No navbar: its links are in-page anchors and would not work from here.
export default async function NotFound() {
  const t = await getNotFoundTranslations();

  return (
    <LocaleDocument locale={LOCALE}>
      <main
        className={`${CONTAINER_CLASS} flex min-h-screen flex-col items-start justify-center`}
      >
        <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">
          {t("title")}
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-wine/80">
          {t("text")}
        </p>
        <div className="mt-10">
          <ButtonLink href={HOME_HREF}>{t("backLabel")}</ButtonLink>
        </div>
      </main>
    </LocaleDocument>
  );
}
