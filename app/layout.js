import { Plus_Jakarta_Sans } from "next/font/google";

import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata = {
  title: "Septian Puji",
  description: "Portfolio of Septian Puji, software developer",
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
