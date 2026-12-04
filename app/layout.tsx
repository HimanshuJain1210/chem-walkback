import type { Metadata, Viewport } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Walk-back Chemistry",
  description: "Find where your understanding broke, rebuild from there, then recall. JEE Chemistry.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <header className="top">
          <a href="/" className="brand">
            <span className="brand-dot" aria-hidden /> Walk-back Chemistry
          </a>
          <nav>
            <a href="/review">Teacher review</a>
          </nav>
        </header>
        {children}
        <footer className="foot">
          Content is checked by a teacher before it goes live. Spot something wrong? Use “Report an error” on any screen.
        </footer>
      </body>
    </html>
  );
}
