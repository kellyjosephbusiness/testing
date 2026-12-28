#!/usr/bin/env node
// Step 1: copies photo candidates from communities' own websites into a PRIVATE review folder.
// Nothing here is published: temp/ is ignored by git and never deployed. See docs/photos.md.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT = "temp/community-photos";
const MIN_WIDTH = 1000;
const PER_LISTING = 8;
const UA = "Mozilla/5.0 (compatible; listing-photo-review/1.0)";
const slugs = new Map(JSON.parse(readFileSync("data/listings/listings.json", "utf8")).map((l) => [l.id, l]));
const rows = readFileSync("data/listings/enrichment/pilot.jsonl", "utf8").trim().split("\n").map((l) => JSON.parse(l)).filter((r) => r.photo_urls?.length && r.confidence === "high" && slugs.has(r.id));
const get = (url) => fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(20000) });

const robots = new Map();
/** Does the site's robots.txt let general crawlers fetch this address? */
async function allowed(url) {
  const u = new URL(url);
  if (!robots.has(u.origin)) robots.set(u.origin, get(`${u.origin}/robots.txt`).then((r) => (r.ok ? r.text() : "")).catch(() => ""));
  const rules = [];
  let mine = false, inAgents = false;
  for (const raw of (await robots.get(u.origin)).split("\n")) {
    const [k, ...v] = raw.replace(/#.*/, "").split(":");
    const key = k.trim().toLowerCase(), val = v.join(":").trim();
    if (key === "user-agent") { mine = (inAgents && mine) || val === "*"; inAgents = true; }
    else if (key) { inAgents = false; if (mine && val && (key === "allow" || key === "disallow")) rules.push([key === "allow", val]); }
  }
  const hit = rules.filter(([, p]) => new RegExp("^" + p.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\\$$/, "$")).test(u.pathname + u.search)).sort((a, b) => b[1].length - a[1].length)[0];
  return hit ? hit[0] : true;
}
/** WordPress keeps the full-size original beside resized copies such as photo-690x330.jpg. */
const bigger = (url) => [...new Set([url.replace(/-\d{2,4}x\d{2,4}(?=\.\w+$)/, ""), url])];

const results = await Promise.all(rows.map(async (r) => {
  const l = slugs.get(r.id);
  const item = { slug: l.slug, name: l.name, city: l.city, state: l.state, website: r.website, contact: r.tour_url, photos: [], skipped: [] };
  for (const url of [...new Set(r.photo_urls)].slice(0, PER_LISTING)) {
    let reason = "could not be fetched";
    for (const u of bigger(url)) {
      try {
        if (!(await allowed(u))) { reason = "the site asks automated tools not to fetch it"; continue; }
        const res = await get(u);
        if (!res.ok) { reason = `the site answered ${res.status}`; continue; }
        const img = sharp(Buffer.from(await res.arrayBuffer())).rotate();
        const m = await img.metadata();
        if ((m.width ?? 0) < MIN_WIDTH) { reason = `too small (${m.width}px wide)`; continue; }
        const file = `${l.slug}/${item.photos.length + 1}.jpg`;
        mkdirSync(path.join(OUT, l.slug), { recursive: true });
        const done = await img.resize({ width: 1600, withoutEnlargement: true }).flatten({ background: "#fff" }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(OUT, file));
        item.photos.push({ file, sourceUrl: u, width: done.width, height: done.height });
        reason = null;
        break;
      } catch (e) { reason = `could not be fetched (${e.name})`; }
    }
    if (reason) item.skipped.push({ url, reason });
  }
  return item;
}));
results.sort((a, b) => b.photos.length - a.photos.length || a.name.localeCompare(b.name));
mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/candidates.json`, JSON.stringify(results, null, 2));

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const web = (u) => (/^https?:/.test(u ?? "") ? esc(u) : "#");
writeFileSync(`${OUT}/review.html`, `<!doctype html><meta charset="utf-8"><title>Community photo review (private)</title><style>body{font:16px/1.5 system-ui;margin:32px auto;max-width:1200px;padding:0 16px;color:#353535}section{border-top:1px solid #ddd;padding:24px 0}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}img{width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:12px}small{color:#666}a{color:#0b663d}</style><h1>Community photo review</h1><p><b>Private.</b> These photos belong to the communities. Publish one only after the community says yes.</p>${results.map((r) => `<section><h2>${esc(r.name)}</h2><p>${esc(r.city)}, ${esc(r.state)} · <a href="${web(r.website)}">Website</a> · <a href="${web(r.contact)}">Contact page</a><br><small>${esc(r.slug)}</small></p><div class="g">${r.photos.map((p, i) => `<figure style="margin:0"><img loading="lazy" src="${esc(p.file)}" alt=""><small>Photo ${i + 1} · ${p.width} × ${p.height}</small></figure>`).join("")}</div>${r.skipped.length ? `<small>${r.skipped.length} left out: ${esc([...new Set(r.skipped.map((s) => s.reason))].join("; "))}</small>` : ""}</section>`).join("")}`);
const good = results.filter((r) => r.photos.length);
console.log(`${good.length} of ${results.length} communities have usable photos, ${good.reduce((n, r) => n + r.photos.length, 0)} photos in all.`);
console.log(`3 or more: ${good.filter((r) => r.photos.length >= 3).length}. Private review page: ${OUT}/review.html`);
const why = {};
for (const s of results.flatMap((r) => r.skipped)) why[s.reason] = (why[s.reason] ?? 0) + 1;
console.log("Left out:", why);
