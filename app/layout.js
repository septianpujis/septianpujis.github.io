import "./globals.css";

export const metadata = {
  title: "Septian Puji",
  description: "Portfolio of Septian Puji, software developer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
