import type { MetadataRoute } from "next";

import { routes } from "@/config/routes";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return site.url
    ? [routes.home, routes.download].map((path) => ({ url: new URL(path, site.url).href }))
    : [];
}
