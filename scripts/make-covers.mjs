// Generates the placeholder cover images (public/projects/<slug>.svg).
// Run: npm run covers. Replace any of them by adding <slug>.png in the same folder.
import fs from "node:fs";
import path from "node:path";

const out = path.join(process.cwd(), "public", "projects");
fs.mkdirSync(out, { recursive: true });

const W = 1600, H = 900;
const T = "#2DD4BF", V = "#8B5CF6";

// `extra` may override fill/stroke (e.g. 'fill="..."'); defaults are only added when not overridden,
// because duplicate attributes make the SVG invalid.
const card = (x, y, w, h, extra = "") => {
  const fill = /\bfill=/.test(extra) ? "" : 'fill="rgba(255,255,255,0.06)"';
  const stroke = /\bstroke=/.test(extra) ? "" : 'stroke="rgba(255,255,255,0.16)"';
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" ${fill} ${stroke} stroke-width="2" ${extra}/>`;
};
const line = (x, y, w, c = "rgba(255,255,255,0.22)", h = 12) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${c}"/>`;
const dot = (x, y, r, c, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
const ring = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(11,16,32,0.9)" stroke="${c}" stroke-width="4"/>`;
const path_ = (d, c, w = 4, extra = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const check = (x, y, c = T) => path_(`M${x} ${y} l12 12 l22 -26`, c, 6);
const bubble = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="${c}"/>`;

function docStack(x, y) {
  let s = "";
  for (let i = 3; i >= 0; i--) s += card(x + i * 22, y + i * 22, 230, 300, `fill="rgba(20,28,52,0.95)"`);
  s += line(x + 30, y + 40, 150, T) + line(x + 30, y + 72, 170) + line(x + 30, y + 98, 130) + line(x + 30, y + 124, 160);
  s += path_(`M${x + 30} ${y + 190} h160 M${x + 30} ${y + 220} h120 M${x + 110} ${y + 160} v100`, "rgba(45,212,191,0.4)", 3);
  return s;
}
function lineChart(x, y, w, h, pts, c) {
  const step = w / (pts.length - 1);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${x + i * step} ${y + h - p * h}`).join(" ");
  return path_(d, c, 6) + `<path d="${d} L${x + w} ${y + h} L${x} ${y + h} Z" fill="${c}" opacity="0.12"/>`;
}

const motifs = {
  "01-rfq": () =>
    docStack(170, 260) +
    path_("M520 410 C600 410 620 450 700 450", T, 4, 'stroke-dasharray="10 12"') +
    ring(790, 450, 90, V) + dot(790, 450, 40, V, 0.6) + dot(790, 450, 18, T) +
    path_("M880 450 C950 450 960 320 1020 320 M880 450 C950 450 960 600 1020 600", T, 4, 'stroke-dasharray="10 12"') +
    card(1030, 200, 400, 220) + line(1065, 240, 160, T) + line(1065, 290, 300) + line(1065, 325, 220) +
    `<rect x="1065" y="360" width="330" height="18" rx="9" fill="rgba(255,255,255,0.1)"/><rect x="1065" y="360" width="280" height="18" rx="9" fill="${T}"/>` +
    card(1030, 470, 400, 230) + bubble(1065, 505, 300, 60, "rgba(139,92,246,0.35)") + line(1090, 530, 220) +
    line(1065, 600, 280) + line(1065, 630, 200) + `<rect x="1065" y="660" width="130" height="24" rx="12" fill="rgba(45,212,191,0.25)"/>`,

  "02-odoo": () =>
    card(150, 220, 420, 460) + bubble(185, 270, 330, 70, "rgba(45,212,191,0.25)") + line(210, 298, 260) +
    bubble(225, 370, 310, 110, "rgba(139,92,246,0.3)") + line(250, 400, 240) + line(250, 435, 200) +
    `<rect x="185" y="600" width="350" height="50" rx="25" fill="rgba(255,255,255,0.08)"/>` +
    path_("M590 450 H690", T, 5) + ring(780, 450, 85, T) +
    `<text x="780" y="466" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="44" fill="${T}">MCP</text>` +
    path_("M870 450 H960", T, 5) +
    [0, 1, 2].map((i) => {
      const x = 980 + i * 160;
      return card(x, 220, 140, 460) + line(x + 20, 250, 90, i === 1 ? V : T) +
        [0, 1, 2].map((j) => card(x + 15, 300 + j * 115, 110, 90, `fill="rgba(255,255,255,0.08)"`) + dot(x + 40, 330 + j * 115, 14, i === 1 ? V : T, 0.8) + line(x + 30, 360 + j * 115, 70, "rgba(255,255,255,0.25)", 10)).join("");
    }).join("") +
    ring(700, 680, 40, V) + path_("M685 680 l10 10 l20 -22", V, 5),

  "03-healthcare": () =>
    [
      [230, "doc"], [530, "ai"], [830, "shield"], [1130, "phone"], [1400, "cal"],
    ].map(([x, k], i, a) => {
      let s = ring(x, 400, 95, i % 2 ? V : T);
      if (k === "doc") s += `<rect x="${x - 40}" y="345" width="80" height="105" rx="10" fill="none" stroke="#fff" stroke-width="4"/>` + path_(`M${x - 10} 395 h20 M${x} 385 v20`, T, 6);
      if (k === "ai") s += dot(x, 400, 32, V, 0.5) + dot(x, 400, 14, T);
      if (k === "shield") s += path_(`M${x} 350 l45 18 v35 c0 30 -20 48 -45 58 c-25 -10 -45 -28 -45 -58 v-35 z`, "#fff", 4) + check(x - 18, 400);
      if (k === "phone") s += `<rect x="${x - 28}" y="345" width="56" height="105" rx="12" fill="none" stroke="#fff" stroke-width="4"/>` + path_(`M${x + 50} 375 q18 25 0 50 M${x + 68} 360 q30 40 0 80`, T, 4);
      if (k === "cal") s += `<rect x="${x - 45}" y="355" width="90" height="85" rx="12" fill="none" stroke="#fff" stroke-width="4"/>` + path_(`M${x - 45} 380 h90`, "#fff", 4) + check(x - 18, 410);
      if (i < a.length - 1) s += path_(`M${x + 105} 400 H${a[i + 1][0] - 105}`, "rgba(255,255,255,0.35)", 4, 'stroke-dasharray="8 12"');
      return s;
    }).join("") +
    card(330, 580, 940, 190) + [0.9, 0.7, 0.5, 0.32].map((w, i) => `<rect x="${370}" y="${612 + i * 36}" width="${w * 500}" height="24" rx="12" fill="${i % 2 ? V : T}" opacity="${0.9 - i * 0.15}"/>`).join("") +
    line(940, 620, 280) + line(940, 660, 220) + line(940, 700, 250),

  "04-stock-ai": () =>
    card(140, 160, 900, 420) + lineChart(190, 230, 800, 300, [0.1, 0.25, 0.2, 0.42, 0.38, 0.55, 0.5, 0.7, 0.66, 0.85, 0.92], T) +
    [...Array(14)].map((_, i) => {
      const x = 200 + i * 56, up = [1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1][i], y = 470 - i * 8;
      return `<rect x="${x}" y="${y}" width="18" height="${up ? 50 : 40}" rx="3" fill="${up ? "#22C55E" : "#EF4444"}" opacity="0.55"/>`;
    }).join("") +
    [0, 1, 2].map((i) => card(140 + i * 310, 620, 280, 140) + line(170 + i * 310, 655, 120, "rgba(255,255,255,0.3)") + line(170 + i * 310, 695, 180, i === 1 ? V : T, 22)).join("") +
    card(1080, 160, 380, 600) + line(1115, 200, 180, V) +
    path_("M1150 420 a120 120 0 0 1 240 0", "rgba(255,255,255,0.15)", 26) + path_("M1150 420 a120 120 0 0 1 170 -85", T, 26) +
    line(1115, 490, 300) + line(1115, 525, 260) + line(1115, 560, 290) + line(1115, 595, 200),

  "05-seo-mcp": () =>
    card(140, 230, 380, 440) + bubble(170, 270, 300, 70, "rgba(139,92,246,0.3)") + line(195, 298, 220) + line(170, 380, 300) + line(170, 415, 260) +
    [0, 1, 2].map((i) => dot(210 + i * 40, 600, 10, T, 1 - i * 0.3)).join("") +
    path_("M540 450 H640", T, 5) + ring(720, 450, 75, V) +
    `<text x="720" y="464" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="36" fill="${V}">MCP</text>` +
    path_("M800 450 H880", T, 5) +
    [[1000, 300, 70, T], [1110, 250, 45, T], [1080, 390, 40, T], [1250, 330, 60, V], [1340, 260, 38, V], [1330, 410, 42, V], [1180, 470, 35, "#F59E0B"], [1270, 520, 28, "#F59E0B"]]
      .map(([x, y, r, c]) => dot(x, y, r, c, 0.45)).join("") +
    card(920, 590, 540, 180) + [0.4, 0.7, 0.55, 0.9, 0.65, 0.8].map((h, i) => `<rect x="${960 + i * 80}" y="${740 - h * 120}" width="46" height="${h * 120}" rx="8" fill="${i % 2 ? V : T}" opacity="0.8"/>`).join(""),

  "06-medical-research": () =>
    `<rect x="300" y="170" width="1000" height="90" rx="45" fill="rgba(255,255,255,0.07)" stroke="rgba(45,212,191,0.6)" stroke-width="3"/>` +
    `<circle cx="360" cy="215" r="20" fill="none" stroke="${T}" stroke-width="5"/>` + path_("M375 230 l18 18", T, 5) + line(410, 208, 520, "rgba(255,255,255,0.3)", 14) +
    [0, 1, 2].map((i) => card(150, 320 + i * 150, 720, 125) + dot(205, 382 + i * 150, 28, i === 1 ? V : T, 0.6) + line(255, 355 + i * 150, 420) + line(255, 390 + i * 150, 320) + line(255, 420 + i * 150, 180, "rgba(255,255,255,0.12)")).join("") +
    card(920, 320, 520, 425, `stroke="${V}"`) + line(960, 360, 200, V) +
    [0, 1, 2, 3, 4].map((i) => dot(970, 420 + i * 60, 8, T) + line(995, 414 + i * 60, 360 - i * 30)).join(""),

  "07-content-agents": () =>
    path_("M180 360 C330 220 470 500 620 360 S910 220 1060 360 S1330 500 1420 360", "rgba(45,212,191,0.5)", 5, 'stroke-dasharray="10 12"') +
    [[180, 360], [330, 290], [470, 430], [620, 360], [770, 290], [910, 430], [1060, 360]].map(([x, y], i) =>
      ring(x, y, 52, i % 2 ? V : T) + dot(x - 16, y - 6, 7, "#fff") + dot(x + 16, y - 6, 7, "#fff") + path_(`M${x - 16} ${y + 16} q16 12 32 0`, "#fff", 4)).join("") +
    [0, 1, 2].map((i) => card(1180 + i * 18, 240 + i * 60, 260, 300, `fill="rgba(20,28,52,0.95)"`)).join("") +
    line(1240, 340, 150, T) + line(1240, 380, 200) + line(1240, 410, 170) + line(1240, 440, 190) +
    `<rect x="300" y="640" width="1000" height="22" rx="11" fill="rgba(255,255,255,0.08)"/><rect x="300" y="640" width="680" height="22" rx="11" fill="${T}"/>`,

  "08-roleplay": () =>
    [0, 1, 2, 3].map((i) => {
      const x = 140 + (i % 2) * 230, y = 160 + Math.floor(i / 2) * 300, c = ["#EC4899", V, T, "#F59E0B"][i];
      return card(x, y, 200, 270) + dot(x + 100, y + 105, 58, c, 0.5) + dot(x + 100, y + 90, 26, "#fff", 0.85) + `<path d="M${x + 55} ${y + 160} q45 -45 90 0" fill="rgba(255,255,255,0.85)"/>` + line(x + 40, y + 205, 120) + line(x + 60, y + 232, 80, "rgba(255,255,255,0.12)");
    }).join("") +
    card(660, 160, 800, 580) + dot(720, 215, 26, "#EC4899", 0.7) + line(765, 205, 180) +
    `<rect x="1280" y="192" width="150" height="44" rx="22" fill="rgba(245,158,11,0.25)"/>` + dot(1310, 214, 10, "#F59E0B") +
    bubble(700, 280, 420, 90, "rgba(236,72,153,0.3)") + bubble(1000, 400, 420, 70, "rgba(45,212,191,0.3)") + bubble(700, 500, 480, 110, "rgba(139,92,246,0.3)") +
    `<rect x="700" y="660" width="720" height="50" rx="25" fill="rgba(255,255,255,0.08)"/>`,

  "09-finchat": () =>
    card(470, 170, 660, 560) + dot(530, 225, 24, "#F59E0B", 0.8) + line(570, 216, 200) +
    bubble(510, 290, 380, 80, "rgba(255,255,255,0.1)") + bubble(710, 400, 380, 120, "rgba(45,212,191,0.28)") + bubble(510, 550, 330, 70, "rgba(255,255,255,0.1)") +
    [[260, 300, T], [220, 520, V], [1340, 300, "#F59E0B"], [1380, 520, T]].map(([x, y, c]) => ring(x, y, 60, c) + dot(x, y, 18, c)).join("") +
    path_("M320 300 H470 M280 520 H470 M1130 300 H1280 M1130 520 H1320", "rgba(255,255,255,0.3)", 3, 'stroke-dasharray="8 10"') +
    `<circle cx="800" cy="800" r="0"/>`,

  "10-chatpdf-azure": () =>
    [0, 1, 2].map((i) => card(150 + i * 35, 200 + i * 40, 150, 190, `fill="rgba(20,28,52,0.95)"`)).join("") +
    `<text x="295" y="380" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="36" fill="${T}">PDF</text>` +
    path_("M560 320 C620 320 620 450 680 450", T, 4, 'stroke-dasharray="10 12"') +
    path_("M700 470 a70 70 0 0 1 40 -110 a90 90 0 0 1 170 20 a60 60 0 0 1 10 120 z", "#38BDF8", 5) +
    path_("M800 410 l-25 40 h30 l-20 40", "#F59E0B", 5) +
    path_("M940 450 H1020", T, 4, 'stroke-dasharray="10 12"') +
    card(1040, 200, 420, 500) + bubble(1075, 250, 300, 70, "rgba(255,255,255,0.1)") + bubble(1135, 350, 290, 140, "rgba(56,189,248,0.25)") + line(1160, 385, 230) + line(1160, 420, 180) + line(1160, 455, 210),

  "11-srs-agent": () =>
    card(170, 170, 560, 580) + card(870, 170, 560, 580, `stroke="${T}"`) +
    [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const bad = i === 1 || i === 4;
      return (bad ? `<rect x="200" y="${232 + i * 70}" width="500" height="40" rx="8" fill="rgba(245,158,11,0.25)"/>` : "") + line(215, 245 + i * 70, 360 - (i % 3) * 60) +
        line(915, 245 + i * 70, 360 - (i % 3) * 60) + check(1340, 250 + i * 70, "#22C55E");
    }).join("") +
    ring(800, 460, 70, V) + `<circle cx="790" cy="450" r="26" fill="none" stroke="#fff" stroke-width="6"/>` + path_("M808 468 l22 22", "#fff", 6),

  "12-pos-automation": () =>
    [[230, 230], [230, 670], [1370, 230], [1370, 670]].map(([x, y], i) =>
      `<rect x="${x - 90}" y="${y - 70}" width="180" height="140" rx="18" fill="rgba(255,255,255,0.06)" stroke="${["#F97316", T, V, "#F59E0B"][i]}" stroke-width="3"/>` +
      `<rect x="${x - 60}" y="${y - 45}" width="120" height="55" rx="6" fill="rgba(255,255,255,0.12)"/>` + line(x - 60, y + 30, 120, "rgba(255,255,255,0.2)", 10) +
      path_(`M${x + (x < 800 ? 95 : -95)} ${y} L${x < 800 ? 660 : 940} 450`, "rgba(255,255,255,0.3)", 4, 'stroke-dasharray="10 12"')).join("") +
    path_("M640 500 a90 90 0 0 1 50 -150 a120 120 0 0 1 230 30 a80 80 0 0 1 10 140 z", "#F97316", 5) +
    `<text x="790" y="478" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="80" fill="${T}">λ</text>`,
};

for (const [slug, draw] of Object.entries(motifs)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs>
    <radialGradient id="g1" cx="0.15" cy="0.1" r="0.7"><stop offset="0" stop-color="${T}" stop-opacity="0.28"/><stop offset="1" stop-color="${T}" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2" cx="0.9" cy="0.95" r="0.7"><stop offset="0" stop-color="${V}" stop-opacity="0.32"/><stop offset="1" stop-color="${V}" stop-opacity="0"/></radialGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="rgba(255,255,255,0.08)"/></pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="#0B1020"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <rect width="${W}" height="${H}" fill="url(#g1)"/>
  <rect width="${W}" height="${H}" fill="url(#g2)"/>
  ${draw()}
</svg>`;
  fs.writeFileSync(path.join(out, `${slug}.svg`), svg);
}
console.log(`Wrote ${Object.keys(motifs).length} covers to ${out}`);
