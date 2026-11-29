import type { Metadata } from "next";
import localFont from "next/font/local";
import "@fontsource/manrope/latin.css";
import "@fontsource/space-grotesk/latin.css";

import "./globals.css";
import { MotionSystem } from "./motion";

const siteUrl = "https://magisintel.nl";
const lato = localFont({
  src: [
    { path: "../public/fonts/lato/lato-400.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/lato/lato-700.woff2", weight: "700", style: "normal" },
    { path: "../public/fonts/lato/lato-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-lato",
  display: "swap",
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Magis Data Intelligence",
      url: siteUrl,
      email: "contact@magisintel.nl",
      logo: `${siteUrl}/images/magis-mark.webp`,
      image: `${siteUrl}/images/gerhard-social-orange.jpg`,
      founder: { "@id": `${siteUrl}/#gerhard-magis` },
      areaServed: { "@type": "Country", name: "Nederland" },
      knowsAbout: [
        "Data-analyse",
        "Managementinformatie",
        "Business intelligence",
        "Strategisch advies",
      ],
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#gerhard-magis`,
      name: "Gerhard Magis",
      honorificSuffix: "PhD",
      jobTitle: "Zelfstandig data-analist en business consultant",
      worksFor: { "@id": `${siteUrl}/#organization` },
      url: `${siteUrl}/over-mij`,
      sameAs: ["https://nl.linkedin.com/in/gerhard-magis-phd-5222943"],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Gerhard Magis, PhD | Data-analist & business consultant",
  description:
    "Minder giswerk. Meer grip. Gerhard Magis helpt je met data-analyse, managementinformatie en onderbouwd beleidsadvies.",
  applicationName: "Magis Data Intelligence",
  authors: [{ name: "Gerhard Magis, PhD" }],
  creator: "Gerhard Magis, PhD",
  category: "Data-analyse en strategisch advies",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: "Magis Data Intelligence",
    title: "Gerhard Magis, PhD | Data-analist & business consultant",
    description:
      "Minder giswerk. Meer grip. Gerhard Magis helpt je met data-analyse, managementinformatie en onderbouwd beleidsadvies.",
    url: "/",
    images: [
      {
        url: "/images/gerhard-social-orange.jpg",
        width: 1200,
        height: 630,
        alt: "Gerhard Magis, PhD. Minder giswerk. Meer grip.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gerhard Magis, PhD | Data-analist & business consultant",
    description:
      "Minder giswerk. Meer grip. Gerhard Magis helpt je met data-analyse, managementinformatie en onderbouwd beleidsadvies.",
    images: ["/images/gerhard-social-orange.jpg"],
  },
  icons: { icon: { url: "/images/magis-mark.webp", type: "image/webp" } },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className={lato.variable}>
        <a className="skip-link" href="#main-content">
          Ga naar de inhoud
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <MotionSystem />
        {children}
      </body>
    </html>
  );
}
