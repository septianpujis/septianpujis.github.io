import "./globals.css";

// Each locale tree renders its own <html lang>, so the root only passes through.
export default function RootLayout({ children }) {
  return children;
}
