import type { Metadata } from "next";

/**
 * Shared SEO helpers for every page template: metadata (title, description, canonical, Open Graph,
 * robots) and schema.org JSON-LD. Structured data only describes what is on the page. Never add
 * ratings, reviews or prices here unless they are real and shown to the visitor.
 */

/** Public origin, without a trailing slash. Set NEXT_PUBLIC_SITE_URL in production. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.bestseniorlivinghomes.com").replace(/\/+$/, "");
export const SITE_NAME = "Best Senior Living Homes";

export const absUrl = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`);

export type PageSeo = {
  /** Page title without the site name (the root layout's template adds it). */
  title: string;
  description: string;
  /** Canonical path, e.g. "/california/assisted-living". */
  path: string;
  /** Thin or duplicate pages: keep them out of search results but let crawlers follow links. */
  noindex?: boolean;
  /** Absolute URL or site path of a share image. */
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

export function pageMetadata({ title, description, path, noindex, image, type = "website", publishedTime, modifiedTime }: PageSeo): Metadata {
  const url = absUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type,
      locale: "en_US",
      ...(image ? { images: [{ url: absUrl(image) }] } : {}),
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: { card: image ? "summary_large_image" : "summary", title, description },
  };
}

type Crumb = { label: string; href?: string };

export function breadcrumbLd(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: absUrl(c.href) } : {}),
    })),
  };
}

/** A list of provider profiles shown on the page, in the order shown. Names and URLs only. */
export function itemListLd({ name, items, offset = 0 }: { name: string; items: { name: string; href: string }[]; offset?: number }) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: offset + i + 1, name: it.name, url: absUrl(it.href) })),
  };
}

export function articleLd({ title, description, path, modified, image }: { title: string; description: string; path: string; modified?: string; image?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    mainEntityOfPage: absUrl(path),
    ...(modified ? { dateModified: modified } : {}),
    ...(image ? { image: absUrl(image) } : {}),
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

/** Only for questions and answers that are visible on the page. */
export function faqLd(faqs: { q: string; a: string[] | string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: Array.isArray(f.a) ? f.a.join(" ") : f.a },
    })),
  };
}

/** Serialises JSON-LD for a <script> tag, escaping "<" so the content can't close the tag. */
export const jsonLdString = (data: object | object[]) => JSON.stringify(data).replace(/</g, "\\u003c");
