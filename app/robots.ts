import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/studio/", "/_next/"],
      },
    ],
    sitemap: "https://itecweb.net/sitemap.xml",
    host: "https://itecweb.net",
  };
}
