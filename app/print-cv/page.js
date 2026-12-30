import { CV, CV_PATH } from "@/app/content";
import { socialMetadata } from "@/app/social-metadata";
import { CvSheet } from "@/component";

// The title is also the file name the browser suggests when saving as PDF.
export const metadata = {
  title: CV.documentTitle,
  ...socialMetadata(CV_PATH),
};

export default function PrintCvPage() {
  return <CvSheet />;
}
