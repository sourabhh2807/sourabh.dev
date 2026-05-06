/* robots.txt — allow everything, point to sitemap. */

import type { MetadataRoute } from "next";

const SITE_URL = "https://sourabh.dev";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
