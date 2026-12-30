import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const LocaleDocument = ({ locale, children }) => (
  <html
    lang={locale}
    className={`${jakarta.variable} motion-safe:scroll-smooth`}
  >
    <body className="bg-paper font-sans text-wine antialiased">{children}</body>
  </html>
);
