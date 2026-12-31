import { getTranslations } from "next-intl/server";

import { localizedUrl, toAbsoluteUrl } from "./absolute-url";
import {
  BACHELOR,
  CONTACT,
  CV,
  HOME_HREF,
  PROFILE,
  SOCIAL_LINKS,
} from "./content";

const SCHEMA_CONTEXT = "https://schema.org";

const buildPerson = async ({ locale, url }) => {
  const tProfile = await getTranslations({
    locale,
    namespace: "common.profile",
  });
  const tCv = await getTranslations({ locale, namespace: "cv" });

  return {
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: tProfile("role"),
    description: tCv("profile.text"),
    url,
    image: toAbsoluteUrl(PROFILE.photos.square.src),
    ...(CONTACT.email && { email: `mailto:${CONTACT.email}` }),
    sameAs: SOCIAL_LINKS.filter((link) => link.href).map((link) => link.href),
    knowsAbout: CV.skillGroups.flatMap((group) => group.items),
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: BACHELOR.organization,
      url: BACHELOR.url,
    },
  };
};

// schema.org ProfilePage: tells search engines and AI crawlers this page is about one person, in this page's language.
export const buildProfilePageJsonLd = async (locale) => {
  const t = await getTranslations({ locale, namespace: "common.metadata" });
  const url = localizedUrl(HOME_HREF, locale);

  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "ProfilePage",
    url,
    inLanguage: locale,
    name: t("socialTitle"),
    description: t("description"),
    mainEntity: await buildPerson({ locale, url }),
  };
};

// JSON.stringify does not escape "<", so a "</script>" inside a value could end the tag early.
export const serializeJsonLd = (data) =>
  JSON.stringify(data).replace(/</g, "\\u003c");
