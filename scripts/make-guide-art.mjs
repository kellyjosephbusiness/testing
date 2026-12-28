#!/usr/bin/env node
// Draws the graphics for guides that explain an idea (costs, contracts, comparisons). Run: node scripts/make-guide-art.mjs
// Everything here is drawn by this script, so the graphics need no license or credit.
import { mkdirSync } from "node:fs";
import sharp from "sharp";

const OUT = "public/sites/best-senior-living/art";
const G = "#0b663d", D = "#084428", M = "#13aa65", L = "#bfe6d3", P = "#e7f7f0", Y = "#f4b942", R = "#ec7f5f", W = "#ffffff", K = "#dbe5df", B = "#7fb5d6";
const rect = (x, y, w, h, f, r = 0, o = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`;
const circ = (x, y, r, f, o = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
const path = (d, f, o = "") => `<path d="${d}" fill="${f}" ${o}/>`;
const line = (d, c, w = 14) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const at = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
const card = (x, y, w, h, r = 36) => `<g filter="url(#s)">${rect(x, y, w, h, W, r)}</g>`;
const tick = (x, y, c = M, s = 1) => at(x, y, s, circ(0, 0, 30, c) + line("M-13 1 L-4 11 L14 -10", W, 8));
const heart = (x, y, s, c) => at(x, y, s, path("M0 34 C-60 -6 -40 -48 -14 -40 C-4 -37 0 -28 0 -24 C0 -28 4 -37 14 -40 C40 -48 60 -6 0 34Z", c));
const person = (x, y, s, c, skin, hair) => at(x, y, s, path("M-62 120 C-62 50 -36 28 0 28 C36 28 62 50 62 120Z", c) + circ(0, -8, 38, skin) + path("M-40 -8 C-44 -58 44 -58 40 -8 C28 -30 -16 -34 -40 -8Z", hair));
const plant = (x, y, s) => at(x, y, s, path("M0 0 C-70 -30 -70 -110 -50 -140 C-10 -110 0 -60 0 0Z", M) + path("M0 0 C70 -40 80 -100 66 -160 C16 -130 0 -70 0 0Z", G) + path("M-46 0 H46 L34 78 H-34Z", R));
/** Forget-me-not, a symbol of dementia care. */
const flower = (x, y) => at(x, y, 1, [0, 72, 144, 216, 288].map((a) => `<circle cx="0" cy="-30" r="22" fill="${B}" transform="rotate(${a})"/>`).join("") + circ(0, 0, 14, Y));
const sun = (x, y) => at(x, y, 1, circ(0, 0, 24, Y) + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M0 -38 V-52" stroke="${Y}" stroke-width="10" stroke-linecap="round" transform="rotate(${a})"/>`).join(""));
const ground = rect(0, 840, 1600, 160, "#d5eee1") ;
const house = (x, y, s, wall, roof, inner = "") => at(x, y, s, rect(-130, -190, 260, 190, wall, 8) + path("M-165 -180 L0 -320 L165 -180Z", roof, `stroke="${roof}" stroke-width="18" stroke-linejoin="round"`) + inner);
const win = (x, y) => rect(x - 28, y - 32, 56, 64, "#f8dc93", 8) + line(`M${x} ${y - 30} V${y + 30} M${x - 26} ${y} H${x + 26}`, W, 5);
const door = (x, c) => rect(x - 34, -112, 68, 112, c, 10) + circ(x + 20, -54, 5, W);

const art = {
  "guide-budgeting":
    ground + card(250, 190, 720, 560) +
    `<g fill="none" stroke-width="88">${[[G, 0, 47], [M, 47, 24], [Y, 71, 17], [R, 88, 12]].map(([c, s, l]) => `<circle cx="500" cy="470" r="150" stroke="${c}" stroke-dasharray="${(l - 1) * 9.425} 943" stroke-dashoffset="${-s * 9.425}" transform="rotate(-90 500 470)"/>`).join("")}</g>` +
    heart(500, 476, 1.3, R) +
    [[G, 340, 170], [M, 430, 130], [Y, 520, 150], [R, 610, 90]].map(([c, y, w]) => circ(740, y, 16, c) + rect(775, y - 11, w - 10, 22, K, 11)).join("") +
    [0, 1, 2, 3, 4].map((i) => `<g>${rect(1075, 780 - i * 44, 190, 40, i % 2 ? "#e5a52c" : Y, 20)}</g>`).join("") + [0, 1, 2].map((i) => rect(1290, 780 - i * 44, 190, 40, i % 2 ? "#e5a52c" : Y, 20)).join("") +
    plant(1385, 620, 0.85) + circ(1170, 500, 74, Y) + circ(1170, 500, 54, "#e5a52c") + heart(1170, 504, 0.7, W),
  "guide-care-types":
    ground +
    house(340, 850, 1.35, W, M, win(-68, -116) + win(68, -116) + door(0, G)) + house(800, 850, 1.6, "#fff7e6", G, win(-76, -116) + win(76, -116) + door(0, R) + win(0, -210)) + house(1260, 850, 1.35, W, R, win(-68, -116) + win(68, -116) + door(0, D)) +
    [[340, M], [1260, R]].map(([x, c]) => `<g filter="url(#s)">${circ(x, 295, 82, W)}</g>`).join("") + `<g filter="url(#s)">${circ(800, 195, 82, W)}</g>` +
    sun(340, 295) + heart(800, 200, 1.05, G) +
    flower(1260, 298) + plant(1520, 800, 0.8) + plant(80, 800, 0.8),
  "guide-agreement":
    ground + `<g transform="rotate(-5 700 480)">${card(440, 110, 560, 720)}${rect(510, 185, 260, 34, G, 17)}` +
    [270, 350, 430, 510].map((y, i) => tick(540, y + 10, i === 2 ? Y : M, 0.8) + rect(590, y - 8, [330, 270, 340, 230][i], 16, K, 8) + rect(590, y + 20, [240, 320, 200, 290][i], 16, K, 8)).join("") +
    line("M520 720 C560 650 590 760 620 700 C650 650 650 750 710 705", G, 9) + line("M510 750 H790", K, 6) + `</g>` +
    line("M1190 640 L1320 780", D, 52) + circ(1080, 520, 165, W, `fill-opacity="0.72"`) + `<circle cx="1080" cy="520" r="165" fill="none" stroke="${G}" stroke-width="34"/>` +
    rect(990, 470, 180, 24, G, 12) + rect(990, 515, 140, 24, M, 12) + rect(990, 560, 165, 24, Y, 12) + plant(230, 800, 1.1),
  "guide-comparing":
    ground + [[270, M, G], [850, Y, R]].map(([x, roof, d], n) => card(x, 130, 480, 680) + rect(x + 30, 160, 420, 260, n ? "#fff3d9" : P, 24) + house(x + 240, 420, 0.72, W, roof, win(-68, -116) + win(68, -116) + door(0, d)) +
      [490, 580, 670].map((y, i) => (n === 1 && i === 1 ? at(x + 80, y, 1, circ(0, 0, 30, K) + line("M-12 0 H12", W, 8)) : tick(x + 80, y, M)) + rect(x + 135, y - 10, [250, 200, 230][i] - n * 25, 20, K, 10)).join("") +
      [0, 1, 2, 3, 4].map((i) => at(x + 75 + i * 52, 755, 0.42, path("M0 -48 L14 -16 L48 -14 L22 9 L31 44 L0 25 L-31 44 L-22 9 L-48 -14 L-14 -16Z", i < 4 - n ? Y : K))).join("")).join("") +
    `<g filter="url(#s)">${circ(800, 470, 70, G)}</g>` + line("M765 455 H830 L812 437 M835 487 H770 L788 505", W, 11),
  "guide-assisted-memory":
    rect(0, 0, 800, 1000, P) + rect(800, 0, 800, 1000, "#fff1d6") + rect(0, 840, 800, 160, "#c9e9d8") + rect(800, 840, 800, 160, "#f8dca4") +
    [[430, G, W], [1170, R, W]].map(([x, c]) => rect(x - 165, 300, 330, 540, W, 20) + rect(x - 135, 330, 270, 510, c, 12) + rect(x - 95, 375, 190, 150, W, 14, `fill-opacity="0.25"`) + rect(x - 95, 560, 190, 220, W, 14, `fill-opacity="0.14"`) + circ(x + 100, 600, 15, Y)).join("") +
    `<g filter="url(#s)">${circ(430, 190, 86, W)}${circ(1170, 190, 86, W)}</g>` + heart(430, 196, 1.1, G) +
    flower(1170, 193) +
    plant(180, 800, 1.1) + plant(1430, 800, 1.1) + line("M800 60 V940", W, 10),
  "guide-siblings":
    ground + card(330, 330, 940, 480) + rect(330, 330, 940, 92, G, 36) + rect(330, 386, 940, 36, G) + [480, 640, 800, 960, 1120].map((x) => circ(x, 376, 12, L)).join("") +
    [0, 1].map((r) => [0, 1, 2, 3, 4].map((c) => { const f = [[M, Y, R, M, B], [Y, B, M, R, Y]][r][c]; return rect(385 + c * 168, 460 + r * 165, 146, 142, P, 20) + circ(458 + c * 168, 522 + r * 165, 34, f) + rect(418 + c * 168, 572 + r * 165, 80, 12, K, 6); }).join("")).join("") +
    person(500, 205, 1.05, M, "#e9b48f", "#5b3a29") + person(700, 205, 1.05, Y, "#a86f4c", "#2f221c") + person(900, 205, 1.05, R, "#f1c9a5", "#b06a35") + person(1100, 205, 1.05, B, "#c98f68", "#3a2a22") + plant(1430, 800, 1.1) + heart(180, 640, 1.7, R),
  "guide-insurance":
    ground + house(800, 850, 1.45, W, M, win(-68, -116) + win(68, -116) + door(0, G)) +
    line("M800 130 V80", D, 18) + path("M270 420 C290 200 540 110 800 110 C1060 110 1310 200 1330 420 C1270 370 1180 370 1118 420 C1050 366 960 366 906 420 C850 372 750 372 694 420 C640 366 550 366 482 420 C420 370 330 370 270 420Z", G) +
    path("M694 420 C700 260 750 150 800 110 C850 150 900 260 906 420 C850 372 750 372 694 420Z", M) + path("M270 420 C290 200 540 110 800 110 C620 170 500 280 482 420 C420 370 330 370 270 420Z", D, `fill-opacity="0.35"`) +
    [[150, 180], [110, 420], [220, 560], [1460, 160], [1420, 400], [1500, 560], [330, 90], [1290, 70]].map(([x, y]) => path(`M${x} ${y} C${x - 30} ${y + 44} ${x - 22} ${y + 70} ${x} ${y + 70} C${x + 22} ${y + 70} ${x + 30} ${y + 44} ${x} ${y}Z`, B)).join("") + plant(420, 800, 1) + `<g filter="url(#s)">${circ(1210, 700, 92, W)}</g>` + tick(1210, 700, M, 2),
};

mkdirSync(OUT, { recursive: true });
for (const [name, body] of Object.entries(art)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000"><defs><filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="14" stdDeviation="20" flood-color="${D}" flood-opacity="0.16"/></filter></defs>${rect(0, 0, 1600, 1000, P)}${circ(230, 180, 330, "#dcf2e7")}${circ(1420, 760, 380, "#dcf2e7")}${body}</svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 88, mozjpeg: true }).toFile(`${OUT}/${name}.jpg`);
}
console.log(`${Object.keys(art).length} graphics written to ${OUT}`);
