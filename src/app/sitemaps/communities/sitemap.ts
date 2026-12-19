import type { MetadataRoute } from "next";
import { listingSitemapChunk, listingSitemapCount } from "@/components/sites/best-senior-living/templates/sitemap";
import { absUrl } from "@/lib/seo";

// /sitemaps/communities/sitemap/{id}.xml: listing profile pages, split into files of 25,000.
export const revalidate = 86400;

export async function generateSitemaps() {
  return Array.from({ length: listingSitemapCount() }, (_, id) => ({ id }));
}

export default async function sitemap(props: { id: Promise<string> }): Promise<MetadataRoute.Sitemap> {
  const id = Number(await props.id);
  return listingSitemapChunk(id).map((path) => ({ url: absUrl(path) }));
}
