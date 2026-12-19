import type { MetadataRoute } from "next";
import { listingSitemapCount, SITEMAP_LISTINGS_BASE } from "@/components/sites/best-senior-living/templates/sitemap";
import { absUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/account", "/saved", "/request", "/search/results"] },
    sitemap: [absUrl("/sitemap.xml"), ...Array.from({ length: listingSitemapCount() }, (_, i) => absUrl(`${SITEMAP_LISTINGS_BASE}/${i}.xml`))],
  };
}
