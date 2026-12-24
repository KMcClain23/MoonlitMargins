import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { PUBLIC_SITE_HIDDEN } from "@/lib/siteVisibility";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api"],
    },
    sitemap: PUBLIC_SITE_HIDDEN ? undefined : absoluteUrl("/sitemap.xml"),
  };
}
