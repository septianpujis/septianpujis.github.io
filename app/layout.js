import { Plus_Jakarta_Sans } from "next/font/google";

import { HOME_PATH, SITE_META, SITE_URL } from "./content";
import { socialMetadata } from "./social-metadata";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_META.title,
  description: SITE_META.description,
  ...socialMetadata(HOME_PATH),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} motion-safe:scroll-smooth`}>
      <body className="bg-paper font-sans text-wine antialiased">
        {children}
      </body>
    </html>
  );
}
