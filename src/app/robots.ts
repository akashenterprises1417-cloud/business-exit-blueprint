
import type { MetadataRoute } from "next";

const BASE_URL = "https://business-exit-blueprint-cu88.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/checkout",
        "/order-confirmation",
        "/download",
        "/privacy",
        "/terms",
        "/refund-policy",
        "/contact",
      ],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
