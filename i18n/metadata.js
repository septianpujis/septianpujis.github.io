import { getTranslations } from "next-intl/server";

import { SITE_URL, SOCIAL_IMAGE } from "@/app/content";
import { localizedPath, routing } from "./routing";

// Open Graph wants language_TERRITORY; add an entry with every new locale in routing.js.
const OG_LOCALES = { en: "en_US", id: "id_ID" };

// Title, description, canonical, hreflang alternates and the link preview for one page in one locale.
export const buildMetadata = async ({ locale, href = "/", titleKey }) => {
  const t = await getTranslations({ locale, namespace: "common.metadata" });
  const tTitle = titleKey ? await getTranslations({ locale }) : null;
  const canonical = localizedPath(href, locale);
  const languages = Object.fromEntries(
    routing.locales.map((alternate) => [
      alternate,
      localizedPath(href, alternate),
    ]),
  );
  const image = { ...SOCIAL_IMAGE, alt: t("socialTitle") };

  return {
    metadataBase: new URL(SITE_URL),
    title: tTitle ? tTitle(titleKey) : t("title"),
    description: t("description"),
    alternates: {
      canonical,
      languages: {
        ...languages,
        "x-default": localizedPath(href, routing.defaultLocale),
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      locale: OG_LOCALES[locale],
      alternateLocale: routing.locales
        .filter((alternate) => alternate !== locale)
        .map((alternate) => OG_LOCALES[alternate]),
      title: t("socialTitle"),
      description: t("description"),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: t("socialTitle"),
      description: t("description"),
      images: [image],
    },
  };
};
