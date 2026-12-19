// Generates labeled SVG placeholders for Best Senior Living Homes.
// Each file marks an image slot to replace with real photography or illustration.
// Usage: node scripts/make-senior-living-placeholders.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = join(process.cwd(), "public/sites/best-senior-living/ph");
mkdirSync(out, { recursive: true });

const tints = {
  mint: ["#e7f7f0", "#0b663d"],
  cream: ["#fff6e9", "#8a5a1f"],
  sky: ["#e8f3ff", "#0a3866"],
  blush: ["#feeeec", "#9a3b2e"],
  sage: ["#eef3e6", "#4b6b2a"],
  lilac: ["#f1edfb", "#5b4a8f"],
};

// Simple house mark scaled to the image.
const house = (cx, cy, s, color) => {
  const w = s;
  const h = s * 0.8;
  const x = cx - w / 2;
  const y = cy - h / 2;
  return `<g fill="none" stroke="${color}" stroke-width="${Math.max(1.5, s / 18)}" stroke-linejoin="round" stroke-linecap="round" opacity=".55">
    <path d="M${x} ${y + h * 0.45} L${cx} ${y} L${x + w} ${y + h * 0.45}"/>
    <path d="M${x + w * 0.14} ${y + h * 0.36} V${y + h} H${x + w * 0.86} V${y + h * 0.36}"/>
    <path d="M${cx - w * 0.12} ${y + h} V${y + h * 0.66} H${cx + w * 0.12} V${y + h}"/>
  </g>`;
};

function svg({ w, h, tint, label, round = false }) {
  const [bg, fg] = tints[tint];
  const s = Math.min(w, h) * (label ? 0.28 : 0.45);
  const font = Math.max(10, Math.min(18, Math.round(w / 22)));
  const showLabel = label && w >= 120 && h >= 90;
  const cy = showLabel ? h / 2 - font : h / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  ${round ? `<circle cx="${w / 2}" cy="${h / 2}" r="${w / 2}" fill="${bg}"/>` : `<rect width="${w}" height="${h}" fill="${bg}"/>`}
  ${house(w / 2, cy, s, fg)}
  ${
    showLabel
      ? `<text x="${w / 2}" y="${cy + s * 0.6 + font * 1.4}" text-anchor="middle" font-family="-apple-system, Helvetica, Arial, sans-serif" font-size="${font}" fill="${fg}" opacity=".75">${label}</text>`
      : ""
  }
</svg>
`;
}

const files = {
  // Home
  "hero.svg": { w: 912, h: 800, tint: "sage", label: "Hero photo · 456×400" },
  "stats.svg": { w: 720, h: 720, tint: "mint", label: "Illustration · 360×360" },
  "savings.svg": { w: 944, h: 836, tint: "cream", label: "Illustration · 472×418" },
  "how-it-works.svg": { w: 944, h: 768, tint: "sky", label: "Illustration · 472×384" },
  "calculator.svg": { w: 112, h: 112, tint: "mint" },
  "fit.svg": { w: 280, h: 224, tint: "cream", label: "Illustration" },
  // Directory pages
  "directory-hero.svg": { w: 944, h: 512, tint: "cream", label: "Illustration · 472×256" },
  "faq.svg": { w: 480, h: 400, tint: "blush", label: "Illustration" },
  // In-home care landing
  "inhome-hero.svg": { w: 880, h: 700, tint: "sky", label: "Illustration · 440×350" },
  "inhome-media.svg": { w: 1118, h: 674, tint: "sage", label: "Photo or video · 559×337" },
  "inhome-cost.svg": { w: 1104, h: 700, tint: "mint", label: "Illustration · 552×350" },
  "inhome-lookfor.svg": { w: 1056, h: 822, tint: "mint", label: "Illustration · 528×411" },
  "inhome-credential.svg": { w: 658, h: 384, tint: "mint", label: "Illustration · 329×192" },
  "inhome-step-1.svg": { w: 1136, h: 362, tint: "cream", label: "Step illustration" },
  "inhome-step-2.svg": { w: 1136, h: 362, tint: "mint", label: "Step illustration" },
  "inhome-step-3.svg": { w: 1136, h: 362, tint: "blush", label: "Step illustration" },
  "inhome-cta.svg": { w: 668, h: 736, tint: "cream", label: "Photo · 334×368" },
  // Resources
  "resources-hero.svg": { w: 1408, h: 794, tint: "cream", label: "Feature image · 704×397" },
  // Cost estimator
  "estimator.svg": { w: 932, h: 732, tint: "mint", label: "Illustration" },
};

Object.keys(tints).forEach((t, i) => {
  files[`card-${i + 1}.svg`] = { w: 700, h: 364, tint: t, label: "Article image" };
  files[`topic-${i + 1}.svg`] = { w: 576, h: 324, tint: t, label: "Topic image" };
  files[`community-${i + 1}.svg`] = { w: 160, h: 160, tint: t };
  files[`avatar-${i + 1}.svg`] = { w: 64, h: 64, tint: t, round: true };
});
files["community-7.svg"] = { w: 160, h: 160, tint: "mint" };

for (const [name, opts] of Object.entries(files)) {
  writeFileSync(join(out, name), svg(opts));
}
console.log(`Wrote ${Object.keys(files).length} placeholders to ${out}`);
