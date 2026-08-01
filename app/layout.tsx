import type { Metadata } from "next";
import "@fontsource-variable/inter/wght.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource/barlow-condensed/latin-900.css";
import "./globals.css";

const siteUrl = process.env.SITE_URL ?? "https://www.medo-food.workers.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MEDO food — No quiet bites",
    template: "%s | MEDO food",
  },
  description:
    "MEDO food serves smashed burgers, crispy chicken, loaded fries and bold street-food flavour in Prishtinë.",
  keywords: [
    "MEDO food",
    "Prishtina burgers",
    "Kosovo fast food",
    "smash burger",
    "street food",
  ],
  authors: [{ name: "MEDO food" }],
  creator: "MEDO food",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    locale: "en_US",
    alternateLocale: "sq_AL",
    siteName: "MEDO food",
    title: "MEDO food — No quiet bites",
    description: "Smashed hard. Sauced loud. Prishtinë street food with nothing to hide.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "MEDO food — No quiet bites" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MEDO food — No quiet bites",
    description: "Smashed hard. Sauced loud. Prishtinë street food with nothing to hide.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
