import type { Metadata } from "next";

import Downloads from "@/features/downloads";

import { routes } from "@/config/routes";
import { site } from "@/config/site";

import { siteMetadata } from "@/lib/seo";

const description =
  "Download Aftertone for Android and iOS, explore every release and read the complete changelog.";

export const metadata: Metadata = {
  title: "Downloads",
  description,
  alternates: { canonical: routes.download },
  openGraph: {
    ...siteMetadata.openGraph,
    title: `Downloads | ${site.name}`,
    description,
    url: new URL(routes.download, site.url).href,
  },
  twitter: { ...siteMetadata.twitter, title: `Downloads | ${site.name}`, description },
};

export default function Page() {
  return <Downloads />;
}
