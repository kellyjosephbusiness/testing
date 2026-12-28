#!/usr/bin/env node
// Step 2: publishes photos for ONE community, after it has said yes.
// node scripts/community-photos/publish.mjs --listing <slug> --photos 1,3,4 --alts "Front entrance|Dining room|Garden" \
//   --granted-by "Name, title" --granted-on 2027-01-05 --evidence "Email reply, saved in ..."
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { parseArgs } from "node:util";

const { values: v } = parseArgs({ options: Object.fromEntries(["listing", "photos", "alts", "granted-by", "granted-on", "evidence"].map((k) => [k, { type: "string" }])) });
const stop = (m) => { console.error(m); process.exit(1); };
for (const k of ["listing", "photos", "alts", "granted-by", "granted-on", "evidence"]) if (!v[k]?.trim()) stop(`--${k} is required. Photos are published only with a recorded permission.`);
if (!/^\d{4}-\d{2}-\d{2}$/.test(v["granted-on"])) stop("--granted-on must look like 2027-01-05");
const REVIEW = "temp/community-photos";
const c = JSON.parse(readFileSync(`${REVIEW}/candidates.json`, "utf8")).find((r) => r.slug === v.listing) ?? stop(`No collected photos for ${v.listing}`);
const picks = v.photos.split(",").map((n) => c.photos[Number(n) - 1] ?? stop(`There is no photo ${n}`));
const alts = v.alts.split("|").map((s) => s.trim());
if (alts.length !== picks.length || alts.some((a) => !a)) stop("Give one description per photo, separated by |");
const dir = `/sites/best-senior-living/communities/${c.slug}`;
rmSync(`public${dir}`, { recursive: true, force: true });
mkdirSync(`public${dir}`, { recursive: true });
const photos = picks.map((p, i) => {
  const from = `${REVIEW}/${p.file}`;
  const src = `${dir}/${createHash("md5").update(readFileSync(from)).digest("hex").slice(0, 10)}.jpg`;
  copyFileSync(from, `public${src}`);
  return { src, alt: alts[i], sourceUrl: p.sourceUrl };
});
const FILE = "data/listings/site/community-photos.json";
const all = existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : {};
all[c.slug] = { permissionOn: v["granted-on"], photos };
writeFileSync(FILE, JSON.stringify(all, null, 2) + "\n");
// Who said yes, and where the proof is, stays out of the public repository.
const LOG = "private/photo-permissions.json";
mkdirSync("private", { recursive: true });
const log = existsSync(LOG) ? JSON.parse(readFileSync(LOG, "utf8")) : {};
log[c.slug] = { grantedBy: v["granted-by"], grantedOn: v["granted-on"], evidence: v.evidence, photos: photos.map((p) => p.sourceUrl) };
writeFileSync(LOG, JSON.stringify(log, null, 2) + "\n");
console.log(`${photos.length} photos added for ${c.name}. Run npm run photos, then commit.`);
