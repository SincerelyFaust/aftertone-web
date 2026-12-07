import type { Metadata } from "next";

import { routes } from "@/config/routes";
import { site } from "@/config/site";

const origin = site.url ? new URL(site.url) : undefined;
const socialImage = origin
  ? { ...site.socialImage, url: new URL(site.socialImage.url, origin).href }
  : undefined;

export const siteMetadata: Metadata = {
  ...(origin ? { metadataBase: origin } : {}),
  applicationName: site.name,
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  ...(origin ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: site.title,
    description: site.description,
    ...(origin ? { url: origin.href } : {}),
    ...(socialImage ? { images: [socialImage] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    ...(socialImage ? { images: [{ url: socialImage.url, alt: socialImage.alt }] } : {}),
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/favicon.ico", sizes: "16x16 32x32 48x48" },
      ...(site.vectorIcon ? [{ url: site.vectorIcon, type: "image/svg+xml" }] : []),
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: site.appleWebApp,
    title: site.shortName,
    statusBarStyle: "default",
  },
};

type WebSite = Readonly<{
  "@type": "WebSite";
  "@id": string;
  name: string;
  url: string;
  inLanguage: string;
  description: string;
}>;

type SoftwareApplication = {
  "@type": "SoftwareApplication";
  "@id": string;
  name: string;
  url: string;
  description: string;
  applicationCategory: "MultimediaApplication";
  operatingSystem: readonly string[];
  isAccessibleForFree: true;
  offers: { "@type": "Offer"; price: 0 };
  downloadUrl: string;
  license: string;
  sameAs: string;
  image: string;
};

type HomeStructuredData = {
  "@context": "https://schema.org";
  "@graph": readonly [WebSite, SoftwareApplication];
};

export const homeStructuredData: HomeStructuredData | undefined = origin
  ? {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${origin.href}#website`,
          name: site.name,
          url: origin.href,
          inLanguage: site.language,
          description: site.description,
        },
        {
          "@type": "SoftwareApplication",
          "@id": `${origin.href}#application`,
          name: site.name,
          url: origin.href,
          description: site.description,
          applicationCategory: "MultimediaApplication",
          operatingSystem: ["Android", "iOS"],
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: 0 },
          downloadUrl: new URL(routes.download, origin).href,
          license: `${site.repository}/blob/main/LICENSE`,
          sameAs: site.repository,
          image: new URL("/icons/icon-512.png", origin).href,
        },
      ],
    }
  : undefined;
