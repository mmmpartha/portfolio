import type { Metadata } from "next";
import "./globals.css";
import { ThemeScript } from "./components/ThemeScript";
import { ThemeProvider } from "./components/ThemeProvider";

export const metadata: Metadata = {
  title: "Parthipan M — React Native Mobile Engineer",
  description:
    "React Native Mobile Engineer (3.7+ years) — iOS & Android, SDK integration, payments, KYC/OCR, ledgers, and in-app GST filing (GSTR-1, GSTR-3B, Nil GST).",
  keywords: [
    "React Native",
    "MERN Stack",
    "Full Stack Engineer",
    "Mobile Developer",
    "NextJS",
    "TypeScript",
  ],
  authors: [{ name: "Parthipan M" }],
  openGraph: {
    type: "website",
    title: "Parthipan M — Full Stack Mobile Engineer",
    description:
      "Building scalable mobile and web applications with React Native, MERN Stack & more.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark h-full scroll-smooth" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
