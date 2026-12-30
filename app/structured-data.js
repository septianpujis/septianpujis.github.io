import { toAbsoluteUrl } from "./absolute-url";
import {
  BACHELOR,
  CONTACT,
  CV,
  PROFILE,
  SITE_META,
  SITE_URL,
  SOCIAL_LINKS,
} from "./content";

const SCHEMA_CONTEXT = "https://schema.org";

const buildPerson = () => ({
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.role,
  description: CV.profile.text,
  url: SITE_URL,
  image: toAbsoluteUrl(PROFILE.photo.src),
  ...(CONTACT.email && { email: `mailto:${CONTACT.email}` }),
  sameAs: SOCIAL_LINKS.filter((link) => link.href).map((link) => link.href),
  knowsAbout: CV.skills.groups.flatMap((group) => group.items),
  alumniOf: { "@type": "CollegeOrUniversity", name: BACHELOR.organization },
});

// schema.org ProfilePage: tells search engines and AI crawlers this page is about one person.
export const buildProfilePageJsonLd = () => ({
  "@context": SCHEMA_CONTEXT,
  "@type": "ProfilePage",
  url: SITE_URL,
  name: SITE_META.socialTitle,
  description: SITE_META.description,
  mainEntity: buildPerson(),
});

// JSON.stringify does not escape "<", so a "</script>" inside a value could end the tag early.
export const serializeJsonLd = (data) =>
  JSON.stringify(data).replace(/</g, "\\u003c");
