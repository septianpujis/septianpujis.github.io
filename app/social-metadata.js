import { SITE_META, SOCIAL_IMAGE } from "./content";

// Canonical, Open Graph and X card for one page; metadata objects are merged shallowly, so each page passes its own path.
export const socialMetadata = (path) => ({
  alternates: { canonical: path },
  openGraph: {
    type: "website",
    url: path,
    title: SITE_META.socialTitle,
    description: SITE_META.description,
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.socialTitle,
    description: SITE_META.description,
    images: [SOCIAL_IMAGE],
  },
});
