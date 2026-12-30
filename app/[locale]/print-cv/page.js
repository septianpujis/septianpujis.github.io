import { setRequestLocale } from "next-intl/server";

import { CV_HREF } from "@/app/content";
import { CvSheet } from "@/component";
import { buildMetadata } from "@/i18n/metadata";

// The title is also the file name the browser suggests when saving as PDF.
export const generateMetadata = async ({ params }) => {
  const { locale } = await params;

  return buildMetadata({ locale, href: CV_HREF, titleKey: "cv.documentTitle" });
};

export default async function PrefixedLocalePrintCv({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <CvSheet />;
}
