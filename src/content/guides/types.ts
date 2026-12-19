/**
 * A family guide. Text fields may contain links written as [label](/path) or [label](https://…),
 * and **bold** for a few key words. Nothing else is parsed.
 */
export type GuideBlock =
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  /** A checklist families can print. */
  | { checklist: string[] }
  /** A short highlighted tip or caution. */
  | { tip: string };

export type Guide = {
  /** Must equal articleSlug(title). */
  slug: string;
  title: string;
  /** One or two sentences, shown under the title and in search results. */
  summary: string;
  readMinutes: number;
  /** Month the facts were last checked, "YYYY-MM". */
  checked: string;
  takeaways: string[];
  sections: { id: string; heading: string; blocks: GuideBlock[] }[];
  /** Official or primary sources the guide's facts rely on. */
  sources: { label: string; url: string }[];
};
