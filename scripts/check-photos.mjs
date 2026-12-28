#!/usr/bin/env node
// Checks the site's photo library. Runs before every build (npm run photos to run it alone).
// Errors stop the build; warnings (unused photos) don't. See docs/photos.md.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const PUB = "public/sites/best-senior-living";
const STOCK = `${PUB}/stock`;
const SITE = "src/components/sites/best-senior-living";
const MIN_WIDTH = 1200;
const MAX_KB = 600;
const errors = [];
const warnings = [];

/** Width and height from a JPEG's header. */
function jpegSize(file) {
  const b = readFileSync(file);
  if (b.readUInt16BE(0) !== 0xffd8) return null;
  for (let i = 2; i + 9 < b.length; ) {
    if (b[i] !== 0xff) return null;
    const m = b[i + 1];
    if (m === 0xff) i++;
    else if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
    else i += 2 + b.readUInt16BE(i + 2);
  }
  return null;
}
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));

/** The photo's own id. The same photo can have a short and a long page address. */
const photoId = (url) => (url.includes("unsplash.com") ? url.replace(/\/$/, "").slice(-11) : (url.match(/(\d+)\/?$/)?.[1] ?? url));

const credits = JSON.parse(readFileSync(`${STOCK}/CREDITS.json`, "utf8"));
const src = [SITE, "src/app", "src/content"].flatMap(walk).filter((f) => /\.tsx?$/.test(f)).map((f) => readFileSync(f, "utf8")).join("\n");

// 1. Every photo is listed, credited, described, sharp enough and not too heavy.
const listed = new Set();
const pages = new Map();
for (const c of credits) {
  for (const k of ["file", "source", "pageUrl", "photographer", "license", "alt"]) if (!c[k]?.trim()) errors.push(`${c.file ?? "?"}: "${k}" is missing in CREDITS.json`);
  if (listed.has(c.file)) errors.push(`${c.file}: listed twice in CREDITS.json`);
  const id = photoId(c.pageUrl ?? "");
  if (pages.has(id)) errors.push(`${c.file}: same photo as ${pages.get(id)}`);
  listed.add(c.file);
  pages.set(id, c.file);
  const f = `${STOCK}/${c.file}`;
  if (!existsSync(f)) {
    errors.push(`${c.file}: listed in CREDITS.json but the file is missing`);
    continue;
  }
  const size = jpegSize(f);
  if (!size) errors.push(`${c.file}: not a readable JPEG`);
  else if (size.w < MIN_WIDTH) errors.push(`${c.file}: ${size.w}px wide; use at least ${MIN_WIDTH}px`);
  const kb = Math.round(statSync(f).size / 1024);
  if (kb > MAX_KB) errors.push(`${c.file}: ${kb} KB; keep it under ${MAX_KB} KB`);
}
for (const f of readdirSync(STOCK)) if (f !== "CREDITS.json" && !listed.has(f)) errors.push(`${f}: no entry in CREDITS.json`);

// 2. Every picture the pages ask for exists.
const used = new Set([...src.matchAll(/stock\("([^"]+)"\)/g)].map((m) => m[1]));
for (const [, slug] of src.matchAll(/\bcare\("([^"]+)"/g)) for (const n of [`hero-${slug}`, `card-${slug}-1`, `card-${slug}-2`]) used.add(n);
for (const n of used) if (!existsSync(`${STOCK}/${n}.jpg`)) errors.push(`stock("${n}") is used on the site but the photo is missing`);
const illus = new Set([...src.matchAll(/illus\("([^"]+)"\)/g)].map((m) => m[1]));
for (const n of illus) if (!existsSync(`${PUB}/illus/${n}.jpg`)) errors.push(`illus("${n}") is used on the site but the file is missing`);

for (const [, n] of src.matchAll(/\bart\("([^"]+)"\)/g)) if (!existsSync(`${PUB}/art/${n}.jpg`)) errors.push(`art("${n}") is used on the site but the graphic is missing`);

// 3. Every guide has its own photo.
const guidePhotos = readFileSync(`${SITE}/photos.ts`, "utf8").split("guidePhotos: Record")[1] ?? "";
const taken = new Map();
for (const [, slug, name] of guidePhotos.matchAll(/"([^"]+)": (?:stock|art)\("([^"]+)"\)/g)) {
  if (taken.has(name)) errors.push(`guides "${slug}" and "${taken.get(name)}" share the photo ${name}`);
  taken.set(name, slug);
}
const withPhoto = new Set(taken.values());
for (const f of walk("src/content/guides")) for (const [, slug] of readFileSync(f, "utf8").matchAll(/slug: "([^"]+)"/g)) if (!withPhoto.has(slug)) errors.push(`guide "${slug}" has no photo in photos.ts`);

// 4. Community photos: only with a recorded permission, sharp, and credited to a real listing.
const communityFile = "data/listings/site/community-photos.json";
let communityPhotos = 0;
if (existsSync(communityFile)) {
  for (const [slug, c] of Object.entries(JSON.parse(readFileSync(communityFile, "utf8")))) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(c.permissionOn ?? "")) errors.push(`${slug}: community photos without a permission date`);
    for (const ph of c.photos) {
      communityPhotos++;
      const f = `public${ph.src}`;
      if (!ph.alt?.trim()) errors.push(`${ph.src}: no description`);
      if (!existsSync(f)) errors.push(`${ph.src}: file is missing`);
      else if ((jpegSize(f)?.w ?? 0) < 1000) errors.push(`${ph.src}: under 1000px wide`);
    }
  }
}

// 5. Photos nobody sees.
for (const f of listed) if (!used.has(f.replace(/\.jpg$/, ""))) warnings.push(`${f} isn't used on any page`);
for (const f of readdirSync(`${PUB}/illus`)) if (!illus.has(f.replace(/\.jpg$/, ""))) warnings.push(`illus/${f} isn't used on any page`);

for (const w of warnings) console.warn(`  note   ${w}`);
for (const e of errors) console.error(`  ERROR  ${e}`);
console.log(`Photos: ${listed.size} in the library, ${withPhoto.size} guides covered, ${communityPhotos} community photos, ${errors.length} errors, ${warnings.length} notes.`);
if (errors.length) process.exit(1);
