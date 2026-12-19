import { allGuideContent, guideBySlug } from "@/content/guides";
import { pageMetadata } from "@/lib/seo";
import { articleSlug, illus, recentArticles, resourceSections, routes } from "../data";

/**
 * Guide catalogue. A guide URL exists for every title in data.ts (resourceSections, recentArticles)
 * and every guide written in src/content/guides. Written guides are indexed; titles without a
 * written guide yet show a "still writing" page that is kept out of search results.
 */
export type GuideEntry = { slug: string; title: string; text?: string; topic?: (typeof resourceSections)[number]; written: boolean };

export function guideIndex(): Map<string, GuideEntry> {
  const map = new Map<string, GuideEntry>();
  for (const s of resourceSections)
    for (const a of s.articles) map.set(articleSlug(a.title), { slug: articleSlug(a.title), title: a.title, text: a.text, topic: s, written: false });
  for (const t of recentArticles) if (!map.has(articleSlug(t))) map.set(articleSlug(t), { slug: articleSlug(t), title: t, written: false });
  for (const g of allGuideContent) {
    const e = map.get(g.slug);
    map.set(g.slug, { ...(e ?? { slug: g.slug, title: g.title }), text: e?.text ?? g.summary, written: true });
  }
  return map;
}

export const guidePath = (slug: string) => `${routes.resources}/${slug}`;
export const topicPath = (id: string) => `${routes.resources}/topic/${id}`;
export const guideImage = illus("spot-faq");

/** "2026-12" → "2026-12-01" for Article dateModified. */
export const checkedDate = (checked?: string) => (checked && /^\d{4}-\d{2}$/.test(checked) ? `${checked}-01` : undefined);

export function guideMetadata(slug: string) {
  const g = guideIndex().get(slug);
  if (!g) return { title: "Guide not found" };
  const content = guideBySlug.get(slug);
  return pageMetadata({
    title: g.title,
    description: content?.summary ?? g.text ?? `${g.title}: a guide for families from Best Senior Living Homes.`,
    path: guidePath(slug),
    noindex: !g.written,
    image: guideImage,
    type: "article",
    modifiedTime: checkedDate(content?.checked),
  });
}

export function topicMetadata(id: string) {
  const s = resourceSections.find((x) => x.id === id);
  if (!s) return { title: "Guides" };
  return pageMetadata({
    title: `${s.title} guides`,
    description: `Family guides about ${s.title.toLowerCase()}: ${s.articles.slice(0, 3).map((a) => a.title).join("; ")}.`,
    path: topicPath(id),
  });
}
