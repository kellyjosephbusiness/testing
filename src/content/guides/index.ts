import { guides as caregiving } from "./caregiving";
import { guides as choosing } from "./choosing";
import { guides as memory } from "./memory";
import { guides as paying } from "./paying";
import type { Guide } from "./types";

export type { Guide } from "./types";
export const allGuideContent: Guide[] = [...paying, ...choosing, ...memory, ...caregiving];
export const guideBySlug = new Map(allGuideContent.map((g) => [g.slug, g]));
