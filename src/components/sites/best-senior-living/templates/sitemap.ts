import { listingSlugs } from "@/lib/listings";
import { careTypePages } from "../care-types";
import { resourceSections, routes } from "../data";
import { guideIndex, guidePath, topicPath } from "./guides";
import { placeSitemapPaths } from "./place";

/** Listing profiles per sitemap file (Google allows up to 50,000 URLs per file). */
export const LISTINGS_PER_SITEMAP = 25000;
export const SITEMAP_LISTINGS_BASE = "/sitemaps/communities/sitemap";

/** Indexable template pages: home and hubs, care types, places, guides and topics. */
export function pageSitemapPaths(): { path: string; priority: number }[] {
  const hubs = [routes.home, routes.communities, routes.search, routes.resources, routes.costEstimator, routes.about, routes.help, routes.forCommunities];
  return [
    ...hubs.map((path) => ({ path, priority: path === routes.home ? 1 : 0.7 })),
    ...careTypePages.map((c) => ({ path: `/${c.slug}`, priority: 0.9 })),
    ...placeSitemapPaths().map((path) => ({ path, priority: path.split("/").length === 2 ? 0.8 : 0.6 })),
    ...resourceSections.map((s) => ({ path: topicPath(s.id), priority: 0.5 })),
    ...[...guideIndex().values()].filter((g) => g.written).map((g) => ({ path: guidePath(g.slug), priority: 0.6 })),
  ];
}

export function listingSitemapCount() {
  return Math.max(1, Math.ceil(listingSlugs().length / LISTINGS_PER_SITEMAP));
}

export function listingSitemapChunk(id: number) {
  return listingSlugs()
    .slice(id * LISTINGS_PER_SITEMAP, (id + 1) * LISTINGS_PER_SITEMAP)
    .map((s) => `${routes.communities}/${s}`);
}
