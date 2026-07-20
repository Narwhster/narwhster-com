import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const RECIPE = {
  palette: {
    shadow: "#4f3617",
    midtone: "#ffc400",
    highlight: "#ffffff",
  },
  midPosition: 0.45,
  gamma: 2,
  blend: 1,
};

const GOLD_WEIGHT = 10;

const EXCLUDE_FROM_GILD = new Set(["camera", "laptop", "mars"]);

const OUTLINE = {
  source: "#c8eef6",
  target: "#c9eff7",
  tolerance: 24,
};

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const STICKERS_DIR = path.join(ROOT, "src", "content", "stickers");
const ASSETS_DIR = path.join(ROOT, "src", "assets", "stickers");

const DATA_URI = /data:image\/(?:png|jpe?g|webp);base64,[A-Za-z0-9+/=]+/;

function hexToRgb(hex) {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!m) throw new Error(`Invalid hex color: ${hex}`);
  return [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)];
}

async function gildRaster(buffer) {
  const { data, info } = await sharp(buffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const [sr, sg, sb] = hexToRgb(RECIPE.palette.shadow);
  const [mr, mg, mb] = hexToRgb(RECIPE.palette.midtone);
  const [hr, hg, hb] = hexToRgb(RECIPE.palette.highlight);
  const mp = Math.min(Math.max(RECIPE.midPosition, 0.001), 0.999);
  const { gamma, blend } = RECIPE;

  const [or, og, ob] = hexToRgb(OUTLINE.source);
  const [tr, tg, tb] = hexToRgb(OUTLINE.target);
  const tol2 = OUTLINE.tolerance * OUTLINE.tolerance;

  const out = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    let t = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    t = Math.pow(t, gamma);
    let nr;
    let ng;
    let nb;
    if (t <= mp) {
      const k = t / mp;
      nr = sr + (mr - sr) * k;
      ng = sg + (mg - sg) * k;
      nb = sb + (mb - sb) * k;
    } else {
      const k = (t - mp) / (1 - mp);
      nr = mr + (hr - mr) * k;
      ng = mg + (hg - mg) * k;
      nb = mb + (hb - mb) * k;
    }
    out[i] = r + (nr - r) * blend;
    out[i + 1] = g + (ng - g) * blend;
    out[i + 2] = b + (nb - b) * blend;
    out[i + 3] = data[i + 3];
  }

  let preserved = 0;
  for (let i = 0; i < data.length; i += 4) {
    const dr = data[i] - or;
    const dg = data[i + 1] - og;
    const db = data[i + 2] - ob;
    if (dr * dr + dg * dg + db * db <= tol2) {
      out[i] = tr;
      out[i + 1] = tg;
      out[i + 2] = tb;
      out[i + 3] = data[i + 3];
      preserved++;
    }
  }

  const png = await sharp(out, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .png()
    .toBuffer();

  return { png, preserved };
}

async function gildSvg(svgPath) {
  const svg = await readFile(svgPath, "utf8");
  const match = svg.match(DATA_URI);
  if (!match) throw new Error(`No embedded raster found in ${svgPath}`);
  const base64 = match[0].slice(match[0].indexOf("base64,") + 7);
  const { png, preserved } = await gildRaster(Buffer.from(base64, "base64"));
  return {
    svg: svg.replace(match[0], `data:image/png;base64,${png.toString("base64")}`),
    preserved,
  };
}

const entries = (await readdir(STICKERS_DIR)).filter(
  (file) => file.endsWith(".json") && !file.endsWith("-gold.json"),
);

let gilded = 0;
for (const file of entries.sort()) {
  const meta = JSON.parse(await readFile(path.join(STICKERS_DIR, file), "utf8"));
  const id = file.replace(/\.json$/, "");
  if (meta.weight === 0) {
    console.log(`${file} -> skipped (weight 0)`);
    continue;
  }
  if (EXCLUDE_FROM_GILD.has(id)) {
    console.log(`${file} -> skipped (excluded from gild)`);
    continue;
  }
  const sourceSvgPath = path.resolve(STICKERS_DIR, meta.svg);
  const goldSvgName = `${path.basename(sourceSvgPath, ".svg")}-gold.svg`;
  const goldSvgPath = path.join(ASSETS_DIR, goldSvgName);

  const { svg: gildedSvg, preserved } = await gildSvg(sourceSvgPath);
  await writeFile(goldSvgPath, gildedSvg);

  const goldMeta = {
    name: `Golden ${meta.name}`,
    weight: GOLD_WEIGHT,
    svg: `../../assets/stickers/${goldSvgName}`,
  };
  const goldJsonName = file.replace(/\.json$/, "-gold.json");
  await writeFile(
    path.join(STICKERS_DIR, goldJsonName),
    `${JSON.stringify(goldMeta, null, 2)}\n`,
  );

  console.log(
    `${file} -> ${goldJsonName} + ${goldSvgName} (outline preserved: ${preserved})`,
  );
  gilded++;
}

console.log(`Gilded ${gilded} stickers.`);
