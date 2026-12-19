import type { MetadataRoute } from "next";
import { pageSitemapPaths } from "@/components/sites/best-senior-living/templates/sitemap";
import { absUrl } from "@/lib/seo";

// /sitemap.xml: every indexable template page. Listing profiles are in /sitemaps/communities/sitemap/{n}.xml,
// listed in robots.txt. The human-readable sitemap is the /sitemap page.
export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  return pageSitemapPaths().map(({ path, priority }) => ({ url: absUrl(path), priority }));
}
