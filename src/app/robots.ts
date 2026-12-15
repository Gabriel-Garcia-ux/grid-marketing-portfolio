import { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/v2", "/copia2", "/bio", "/links"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
