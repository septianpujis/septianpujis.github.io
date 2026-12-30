import { setRequestLocale } from "next-intl/server";

import { CV_HREF } from "@/app/content";
import { CvSheet } from "@/component";
import { buildMetadata } from "@/i18n/metadata";
import { routing } from "@/i18n/routing";

const LOCALE = routing.defaultLocale;

// The title is also the file name the browser suggests when saving as PDF.
export const generateMetadata = () =>
  buildMetadata({
    locale: LOCALE,
    href: CV_HREF,
    titleKey: "cv.documentTitle",
  });

export default function DefaultLocalePrintCv() {
  setRequestLocale(LOCALE);

  return <CvSheet />;
}
