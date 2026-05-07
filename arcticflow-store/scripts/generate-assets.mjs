import { mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const outDir = path.resolve("public/assets");

const colors = {
  ink: "#18212b",
  muted: "#5d6b7a",
  blue: "#004e9f",
  blue2: "#0077d9",
  cyan: "#4fd3ff",
  mint: "#48d6c5",
  yellow: "#f0c933",
  red: "#ba1a1a",
  shell: "#f7fbff",
  line: "#c6d7e6",
  darkVent: "#263d50",
};

const esc = (value) =>
  String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function defs() {
  return `
    <defs>
      <linearGradient id="bgBlue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f8fcff"/>
        <stop offset="0.52" stop-color="#e6f5ff"/>
        <stop offset="1" stop-color="#d5e9ff"/>
      </linearGradient>
      <linearGradient id="bgLaundry" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fbfdff"/>
        <stop offset="0.5" stop-color="#eaf7f6"/>
        <stop offset="1" stop-color="#dcecff"/>
      </linearGradient>
      <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset="1" stop-color="#e8f2fb"/>
      </linearGradient>
      <linearGradient id="panelWarm" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset="1" stop-color="#eef7f5"/>
      </linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.82"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0.32"/>
      </linearGradient>
      <linearGradient id="doorGlass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#d9f6ff"/>
        <stop offset="0.48" stop-color="#91d8ef"/>
        <stop offset="1" stop-color="#294e68"/>
      </linearGradient>
      <radialGradient id="coolAura" cx="50%" cy="44%" r="64%">
        <stop offset="0" stop-color="#c9f3ff" stop-opacity="0.9"/>
        <stop offset="0.55" stop-color="#72d9ff" stop-opacity="0.28"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
      <filter id="shadow" x="-20%" y="-25%" width="140%" height="160%" color-interpolation-filters="sRGB">
        <feDropShadow dx="0" dy="24" stdDeviation="26" flood-color="#003969" flood-opacity="0.18"/>
      </filter>
      <filter id="smallShadow" x="-20%" y="-20%" width="140%" height="150%" color-interpolation-filters="sRGB">
        <feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="#003969" flood-opacity="0.12"/>
      </filter>
    </defs>
  `;
}

function svg(width, height, body) {
  return Buffer.from(`
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${defs()}
      ${body}
    </svg>
  `);
}

function backdrop(width, height, theme = "cool") {
  const fill = theme === "laundry" ? "url(#bgLaundry)" : "url(#bgBlue)";
  const accent = theme === "laundry" ? colors.mint : colors.cyan;
  return `
    <rect width="${width}" height="${height}" rx="0" fill="${fill}"/>
    <path d="M-80 ${height * 0.72} C ${width * 0.2} ${height * 0.52}, ${width * 0.45} ${height * 0.98}, ${width + 80} ${height * 0.68}" stroke="${accent}" stroke-opacity="0.18" stroke-width="${height * 0.22}" stroke-linecap="round"/>
    <path d="M${width * 0.08} ${height * 0.23} H${width * 0.92}" stroke="#ffffff" stroke-opacity="0.75" stroke-width="2"/>
    <path d="M${width * 0.1} ${height * 0.28} H${width * 0.72}" stroke="#ffffff" stroke-opacity="0.5" stroke-width="2"/>
    <g opacity="0.12">
      ${Array.from({ length: 8 }, (_, i) => {
        const x = width * (0.08 + i * 0.12);
        return `<path d="M${x} ${height * 0.08} V${height * 0.92}" stroke="${colors.blue}" stroke-width="1"/>`;
      }).join("")}
    </g>
  `;
}

function labelChip(x, y, text, accent = colors.blue) {
  return `
    <g filter="url(#smallShadow)">
      <rect x="${x}" y="${y}" width="${Math.max(108, text.length * 10 + 42)}" height="46" rx="23" fill="#ffffff" opacity="0.92"/>
      <circle cx="${x + 24}" cy="${y + 23}" r="9" fill="${accent}"/>
      <text x="${x + 43}" y="${y + 29}" font-family="Inter, Arial, sans-serif" font-size="18" font-weight="700" fill="${colors.ink}">${esc(text)}</text>
    </g>
  `;
}

function airflow(x, y, w, color = colors.cyan, opacity = 0.88) {
  return `
    <g opacity="${opacity}">
      <path d="M${x} ${y} C ${x + w * 0.24} ${y - 70}, ${x + w * 0.42} ${y + 82}, ${x + w * 0.62} ${y + 15} C ${x + w * 0.78} ${y - 40}, ${x + w * 0.9} ${y - 16}, ${x + w} ${y + 32}" stroke="${color}" stroke-width="17" stroke-linecap="round"/>
      <path d="M${x + 110} ${y + 94} C ${x + w * 0.34} ${y + 33}, ${x + w * 0.45} ${y + 156}, ${x + w * 0.66} ${y + 96} C ${x + w * 0.84} ${y + 42}, ${x + w * 0.95} ${y + 86}, ${x + w + 20} ${y + 132}" stroke="${colors.blue2}" stroke-opacity="0.58" stroke-width="14" stroke-linecap="round"/>
      <path d="M${x - 85} ${y + 170} C ${x + w * 0.12} ${y + 100}, ${x + w * 0.34} ${y + 230}, ${x + w * 0.55} ${y + 176} C ${x + w * 0.76} ${y + 120}, ${x + w * 0.9} ${y + 174}, ${x + w + 95} ${y + 222}" stroke="${color}" stroke-opacity="0.54" stroke-width="12" stroke-linecap="round"/>
    </g>
  `;
}

function snowflake(x, y, scale = 1, color = colors.cyan) {
  return `
    <g transform="translate(${x} ${y}) scale(${scale})" opacity="0.72">
      <path d="M0 24H48M24 0V48M7 7L41 41M41 7L7 41" stroke="${color}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="24" cy="24" r="5" fill="#ffffff"/>
    </g>
  `;
}

function airConditioner(x, y, w, options = {}) {
  const h = options.slim ? w * 0.3 : w * 0.36;
  const accent = options.accent ?? colors.blue2;
  const ventH = h * 0.21;
  return `
    <g transform="translate(${x} ${y})" filter="url(#shadow)">
      <rect x="0" y="0" width="${w}" height="${h}" rx="${h * 0.2}" fill="url(#panel)"/>
      <path d="M${w * 0.06} ${h * 0.08} H${w * 0.94}" stroke="#ffffff" stroke-width="${h * 0.11}" stroke-linecap="round" opacity="0.62"/>
      <rect x="${w * 0.06}" y="${h * 0.17}" width="${w * 0.82}" height="${h * 0.28}" rx="${h * 0.1}" fill="#ffffff" opacity="0.52"/>
      <path d="M${w * 0.14} ${h * 0.33} H${w * 0.82}" stroke="${accent}" stroke-width="${h * 0.032}" stroke-linecap="round"/>
      <path d="M${w * 0.17} ${h * 0.43} H${w * 0.42}" stroke="#bfd2e2" stroke-width="${h * 0.022}" stroke-linecap="round"/>
      <path d="M${w * 0.48} ${h * 0.43} H${w * 0.66}" stroke="#d8e5ef" stroke-width="${h * 0.022}" stroke-linecap="round"/>
      <rect x="${w * 0.73}" y="${h * 0.39}" width="${w * 0.08}" height="${h * 0.06}" rx="${h * 0.03}" fill="#d9e9f5"/>
      <circle cx="${w * 0.85}" cy="${h * 0.42}" r="${h * 0.034}" fill="${accent}"/>
      <path d="M${w * 0.06} ${h * 0.66} C ${w * 0.07} ${h * 0.56}, ${w * 0.1} ${h * 0.52}, ${w * 0.16} ${h * 0.52} H${w * 0.86} C ${w * 0.92} ${h * 0.52}, ${w * 0.95} ${h * 0.57}, ${w * 0.96} ${h * 0.66} L${w * 0.98} ${h * 0.82} H${w * 0.04} L${w * 0.06} ${h * 0.66}Z" fill="#cfe0ef"/>
      <path d="M${w * 0.06} ${h * 0.78} H${w * 0.98} L${w * 0.95} ${h * 0.96} H${w * 0.1} C${w * 0.07} ${h * 0.96}, ${w * 0.045} ${h * 0.89}, ${w * 0.04} ${h * 0.82} Z" fill="${colors.darkVent}"/>
      ${Array.from({ length: 7 }, (_, i) => {
        const px = w * (0.16 + i * 0.115);
        return `<path d="M${px} ${h * 0.8} L${px + w * 0.035} ${h * 0.96}" stroke="#90a9bd" stroke-width="${h * 0.018}" stroke-linecap="round" opacity="0.8"/>`;
      }).join("")}
      <path d="M${w * 0.11} ${h * 0.79} C ${w * 0.24} ${h * 0.9}, ${w * 0.39} ${h * 0.98}, ${w * 0.57} ${h * 0.85} C ${w * 0.7} ${h * 0.76}, ${w * 0.82} ${h * 0.83}, ${w * 0.93} ${h * 0.92}" stroke="#ffffff" stroke-width="${Math.max(6, ventH * 0.16)}" stroke-linecap="round" opacity="0.35"/>
      <rect x="0" y="0" width="${w}" height="${h}" rx="${h * 0.2}" stroke="#ffffff" stroke-width="6" opacity="0.7"/>
    </g>
  `;
}

function acProductAsset(product, variant) {
  const accent = product.accent;
  const unitWidth = variant === "slim-detail" ? 920 : product.slim ? 840 : 900;
  const unitX = (1200 - unitWidth) / 2;
  const base =
    variant === "room"
      ? `
        <rect width="1200" height="900" fill="#f8fbff"/>
        <rect x="0" y="0" width="1200" height="585" fill="url(#bgBlue)"/>
        <path d="M120 620 H1080" stroke="#d5e3ee" stroke-width="4"/>
        <rect x="88" y="620" width="1024" height="190" rx="34" fill="#ffffff" opacity="0.72"/>
        <rect x="160" y="654" width="260" height="104" rx="28" fill="#dbeef8"/>
        <rect x="780" y="610" width="210" height="180" rx="28" fill="#e7f0f7"/>
        <path d="M835 610 V790" stroke="#c6d6e3" stroke-width="6"/>
        <path d="M170 206 H1030" stroke="#d7e8f5" stroke-width="2"/>
        ${airConditioner(210, 202, 780, { accent, slim: product.slim })}
        ${airflow(250, 530, 700, accent, 0.56)}
      `
      : `
        ${backdrop(1200, 900, "cool")}
        <ellipse cx="610" cy="500" rx="515" ry="334" fill="url(#coolAura)"/>
        ${snowflake(130, 646, 1.12, colors.cyan)}
        ${snowflake(1018, 678, 0.72, accent)}
        ${airConditioner(unitX, variant === "feature" ? 205 : 178, unitWidth, { accent, slim: product.slim })}
        ${airflow(270, variant === "feature" ? 605 : 585, 620, accent)}
        ${labelChip(88, 96, product.power, accent)}
        ${labelChip(88, 158, product.rating, colors.mint)}
      `;

  const detail =
    variant === "feature"
      ? `
        <g filter="url(#smallShadow)">
          <rect x="762" y="112" width="290" height="210" rx="30" fill="#ffffff" opacity="0.84"/>
          <path d="M805 164 H1010" stroke="${accent}" stroke-width="13" stroke-linecap="round"/>
          <path d="M805 208 H976" stroke="#c8d9e7" stroke-width="10" stroke-linecap="round"/>
          <path d="M805 252 H936" stroke="#dce8f1" stroke-width="10" stroke-linecap="round"/>
          <circle cx="1006" cy="254" r="22" fill="${colors.mint}"/>
          <path d="M994 254 H1018M1006 242 V266" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
        </g>
      `
      : "";

  return svg(1200, 900, `${base}${detail}`);
}

function washerFront(x, y, w, options = {}) {
  const h = w * 1.14;
  const accent = options.accent ?? colors.mint;
  return `
    <g transform="translate(${x} ${y})" filter="url(#shadow)">
      <rect x="0" y="0" width="${w}" height="${h}" rx="${w * 0.1}" fill="url(#panelWarm)"/>
      <rect x="${w * 0.08}" y="${w * 0.07}" width="${w * 0.4}" height="${w * 0.09}" rx="${w * 0.035}" fill="#dfeaf2"/>
      <circle cx="${w * 0.78}" cy="${w * 0.115}" r="${w * 0.06}" fill="${accent}"/>
      <circle cx="${w * 0.78}" cy="${w * 0.115}" r="${w * 0.027}" fill="#ffffff"/>
      <path d="M${w * 0.56} ${w * 0.115} H${w * 0.68}" stroke="#b9cbd8" stroke-width="${w * 0.018}" stroke-linecap="round"/>
      <circle cx="${w * 0.5}" cy="${w * 0.58}" r="${w * 0.29}" fill="#d3e3ef"/>
      <circle cx="${w * 0.5}" cy="${w * 0.58}" r="${w * 0.23}" fill="url(#doorGlass)"/>
      <path d="M${w * 0.3} ${w * 0.6} C ${w * 0.42} ${w * 0.52}, ${w * 0.54} ${w * 0.68}, ${w * 0.7} ${w * 0.57}" stroke="#ffffff" stroke-opacity="0.72" stroke-width="${w * 0.03}" stroke-linecap="round"/>
      <path d="M${w * 0.32} ${w * 0.68} C ${w * 0.46} ${w * 0.78}, ${w * 0.58} ${w * 0.58}, ${w * 0.68} ${w * 0.72}" stroke="${accent}" stroke-opacity="0.7" stroke-width="${w * 0.024}" stroke-linecap="round"/>
      <path d="M${w * 0.2} ${h * 0.92} H${w * 0.8}" stroke="#c2d1dc" stroke-width="${w * 0.02}" stroke-linecap="round"/>
      <rect x="0" y="0" width="${w}" height="${h}" rx="${w * 0.1}" stroke="#ffffff" stroke-width="6" opacity="0.72"/>
    </g>
  `;
}

function washerTop(x, y, w, options = {}) {
  const h = w * 1.05;
  const accent = options.accent ?? colors.mint;
  return `
    <g transform="translate(${x} ${y})" filter="url(#shadow)">
      <rect x="0" y="${w * 0.18}" width="${w}" height="${h * 0.82}" rx="${w * 0.1}" fill="url(#panelWarm)"/>
      <path d="M${w * 0.08} ${w * 0.08} H${w * 0.92} L${w} ${w * 0.2} H0 Z" fill="#ffffff"/>
      <path d="M${w * 0.18} ${w * 0.15} H${w * 0.82} L${w * 0.88} ${w * 0.24} H${w * 0.12} Z" fill="#d9eef6"/>
      <path d="M${w * 0.2} ${w * 0.2} C ${w * 0.38} ${w * 0.13}, ${w * 0.5} ${w * 0.29}, ${w * 0.75} ${w * 0.2}" stroke="${accent}" stroke-width="${w * 0.035}" stroke-linecap="round"/>
      <rect x="${w * 0.12}" y="${w * 0.34}" width="${w * 0.76}" height="${w * 0.12}" rx="${w * 0.035}" fill="#e2edf4"/>
      <circle cx="${w * 0.78}" cy="${w * 0.4}" r="${w * 0.045}" fill="${accent}"/>
      <rect x="${w * 0.13}" y="${w * 0.56}" width="${w * 0.74}" height="${w * 0.34}" rx="${w * 0.055}" fill="#edf5f9"/>
      <path d="M${w * 0.22} ${w * 0.74} H${w * 0.78}" stroke="#c3d3df" stroke-width="${w * 0.018}" stroke-linecap="round"/>
      <rect x="0" y="${w * 0.08}" width="${w}" height="${h * 0.92}" rx="${w * 0.1}" stroke="#ffffff" stroke-width="6" opacity="0.72"/>
    </g>
  `;
}

function laundryWaves(x, y, w, color = colors.mint) {
  return `
    <path d="M${x} ${y} C ${x + w * 0.2} ${y - 58}, ${x + w * 0.38} ${y + 72}, ${x + w * 0.58} ${y + 16} C ${x + w * 0.75} ${y - 32}, ${x + w * 0.86} ${y - 8}, ${x + w} ${y + 34}" stroke="${color}" stroke-width="16" stroke-linecap="round" opacity="0.76"/>
    <path d="M${x + 70} ${y + 82} C ${x + w * 0.26} ${y + 22}, ${x + w * 0.46} ${y + 128}, ${x + w * 0.66} ${y + 73} C ${x + w * 0.82} ${y + 30}, ${x + w * 0.92} ${y + 62}, ${x + w + 40} ${y + 112}" stroke="${colors.blue2}" stroke-width="13" stroke-linecap="round" opacity="0.45"/>
  `;
}

function washerProductAsset(product, variant) {
  const isTop = product.kind === "top";
  const machine =
    isTop
      ? washerTop(425, variant === "room" ? 214 : 164, 330, { accent: product.accent })
      : washerFront(430, variant === "room" ? 190 : 135, 340, { accent: product.accent });
  const base =
    variant === "room"
      ? `
        <rect width="1200" height="900" fill="#fbfdff"/>
        <rect width="1200" height="600" fill="url(#bgLaundry)"/>
        <rect x="96" y="624" width="1008" height="174" rx="36" fill="#ffffff" opacity="0.72"/>
        <path d="M130 622 H1070" stroke="#d6e4ec" stroke-width="4"/>
        <rect x="172" y="176" width="238" height="520" rx="32" fill="#eef6f6"/>
        <path d="M208 246 H370M208 304 H338M208 362 H370" stroke="#d1e2e2" stroke-width="12" stroke-linecap="round"/>
        <rect x="798" y="210" width="214" height="430" rx="34" fill="#eef4fb"/>
        <path d="M836 286 H974M836 344 H960M836 402 H988" stroke="#d3e0ea" stroke-width="12" stroke-linecap="round"/>
        ${machine}
        ${laundryWaves(292, 710, 620, product.accent)}
      `
      : `
        ${backdrop(1200, 900, "laundry")}
        <ellipse cx="600" cy="512" rx="442" ry="320" fill="url(#coolAura)" opacity="0.74"/>
        ${machine}
        ${laundryWaves(272, 676, 620, product.accent)}
        ${labelChip(88, 96, product.capacity, product.accent)}
        ${labelChip(88, 158, product.rating, colors.blue2)}
      `;

  const detail =
    variant === "feature"
      ? `
        <g filter="url(#smallShadow)">
          <rect x="758" y="108" width="304" height="224" rx="34" fill="#ffffff" opacity="0.86"/>
          <circle cx="858" cy="220" r="62" fill="url(#doorGlass)"/>
          <path d="M806 222 C 838 194, 872 250, 914 212" stroke="#ffffff" stroke-width="13" stroke-linecap="round" opacity="0.74"/>
          <path d="M948 164 H1012" stroke="${product.accent}" stroke-width="14" stroke-linecap="round"/>
          <path d="M948 210 H1028" stroke="#c9d9e4" stroke-width="10" stroke-linecap="round"/>
          <path d="M948 250 H1002" stroke="#dce7ee" stroke-width="10" stroke-linecap="round"/>
        </g>
      `
      : "";

  return svg(1200, 900, `${base}${detail}`);
}

function categoryAsset(kind) {
  if (kind === "ac") {
    return svg(
      1400,
      700,
      `
      ${backdrop(1400, 700, "cool")}
      <rect x="0" y="0" width="1400" height="700" fill="#004e9f" opacity="0.05"/>
      ${airConditioner(355, 115, 770, { accent: colors.cyan })}
      ${airflow(335, 470, 700, colors.cyan, 0.72)}
      ${snowflake(160, 170, 0.86, colors.cyan)}
      ${snowflake(1170, 500, 0.68, colors.blue2)}
      `
    );
  }

  return svg(
    1400,
    700,
    `
    ${backdrop(1400, 700, "laundry")}
    ${washerFront(392, 95, 290, { accent: colors.mint })}
    ${washerTop(756, 150, 270, { accent: colors.blue2 })}
    ${laundryWaves(355, 520, 670, colors.mint)}
    <path d="M190 166 C 250 110, 326 118, 372 178" stroke="${colors.mint}" stroke-width="16" stroke-linecap="round" opacity="0.35"/>
    <path d="M1095 222 C 1155 176, 1222 204, 1254 264" stroke="${colors.blue2}" stroke-width="15" stroke-linecap="round" opacity="0.32"/>
    `
  );
}

function homeHeroAsset() {
  return svg(
    1600,
    1100,
    `
    ${backdrop(1600, 1100, "cool")}
    <ellipse cx="792" cy="602" rx="620" ry="420" fill="url(#coolAura)"/>
    ${airConditioner(258, 218, 805, { accent: colors.cyan })}
    ${washerFront(1040, 320, 250, { accent: colors.mint })}
    ${laundryWaves(720, 812, 555, colors.mint)}
    ${airflow(220, 730, 650, colors.cyan, 0.76)}
    ${labelChip(164, 120, "A+++ Inverter", colors.mint)}
    ${labelChip(1142, 212, "Steam Wash", colors.blue2)}
    ${snowflake(180, 846, 1, colors.cyan)}
    ${snowflake(1322, 742, 0.7, colors.mint)}
    `
  );
}

function ogAsset() {
  return svg(
    1200,
    630,
    `
    ${backdrop(1200, 630, "cool")}
    <rect x="70" y="72" width="1060" height="486" rx="42" fill="#ffffff" opacity="0.62"/>
    <text x="116" y="160" font-family="Inter, Arial, sans-serif" font-size="68" font-weight="800" fill="${colors.blue}">ArcticFlow</text>
    <text x="120" y="218" font-family="Inter, Arial, sans-serif" font-size="28" font-weight="700" fill="${colors.ink}">May lanh &amp; may giat chinh hang</text>
    <text x="122" y="272" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="600" fill="${colors.muted}">Tiet kiem dien. Lap dat nhanh. Bao hanh dai han.</text>
    ${airConditioner(465, 155, 480, { accent: colors.cyan })}
    ${washerFront(880, 232, 156, { accent: colors.mint })}
    ${airflow(438, 448, 460, colors.cyan, 0.64)}
    `
  );
}

const acProducts = [
  {
    id: "ml-001",
    power: "1.5 HP",
    rating: "A+++",
    accent: colors.cyan,
  },
  {
    id: "ml-002",
    power: "2 HP",
    rating: "AI Sensor",
    accent: colors.blue2,
  },
  {
    id: "ml-003",
    power: "1 HP Slim",
    rating: "18 dB",
    accent: colors.mint,
    slim: true,
  },
];

const washerProducts = [
  {
    id: "mg-001",
    capacity: "9 kg",
    rating: "Steam",
    accent: colors.mint,
    kind: "front",
  },
  {
    id: "mg-002",
    capacity: "12 kg",
    rating: "Wash + Dry",
    accent: colors.blue2,
    kind: "front",
  },
  {
    id: "mg-003",
    capacity: "7 kg",
    rating: "Compact",
    accent: colors.yellow,
    kind: "top",
  },
];

async function writeAsset(relativePath, buffer, format) {
  const target = path.join(outDir, relativePath);
  await mkdir(path.dirname(target), { recursive: true });
  const image = sharp(buffer);

  if (format === "jpg") {
    await image.flatten({ background: "#f8fcff" }).jpeg({ quality: 90, mozjpeg: true }).toFile(target);
    return;
  }

  await image.png({ compressionLevel: 9, adaptiveFiltering: true }).toFile(target);
}

const jobs = [
  ["marketing/home-hero-appliances.jpg", homeHeroAsset(), "jpg"],
  ["categories/may-lanh-category.jpg", categoryAsset("ac"), "jpg"],
  ["categories/may-giat-category.jpg", categoryAsset("washer"), "jpg"],
  ["../og-image.jpg", ogAsset(), "jpg"],
];

for (const product of acProducts) {
  jobs.push([`products/${product.id}-main.png`, acProductAsset(product, "main"), "png"]);
  jobs.push([`products/${product.id}-feature.png`, acProductAsset(product, "feature"), "png"]);
  jobs.push([`products/${product.id}-room.jpg`, acProductAsset(product, "room"), "jpg"]);
}

for (const product of washerProducts) {
  jobs.push([`products/${product.id}-main.png`, washerProductAsset(product, "main"), "png"]);
  jobs.push([`products/${product.id}-feature.png`, washerProductAsset(product, "feature"), "png"]);
  jobs.push([`products/${product.id}-room.jpg`, washerProductAsset(product, "room"), "jpg"]);
}

await Promise.all(jobs.map(([relativePath, buffer, format]) => writeAsset(relativePath, buffer, format)));

console.log(`Generated ${jobs.length} assets in ${outDir}`);
