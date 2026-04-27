import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tapient — Turn your phone into an agent",
  description:
    "Tapient is a mobile AI agent platform for Android that makes automation as easy as installing an app — with reusable skills you can create, run, and share.",
  openGraph: {
    title: "Tapient — Turn your phone into an agent",
    description:
      "A mobile AI agent platform for Android. Easy to install. Interoperable across devices. Powered by a marketplace of reusable skills.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      style={{ fontFamily: "var(--font-inter), ui-sans-serif, system-ui, -apple-system, sans-serif" }}
    >
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
