import { CV } from "@/app/content";
import { CvSheet } from "@/component";

// The title is also the file name the browser suggests when saving as PDF.
export const metadata = {
  title: CV.documentTitle,
};

export default function PrintCvPage() {
  return <CvSheet />;
}
