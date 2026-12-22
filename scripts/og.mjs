// Draws the 1200x630 share images in public/og from the same cutouts and shapes the site uses.
import { mkdirSync, readFileSync } from "node:fs";
import sharp from "sharp";

const W = 1200;
const H = 630;
const src = readFileSync("src/data/stages.ts", "utf8");
const { stages } = await import(
  "data:text/javascript," + encodeURIComponent(src.slice(src.indexOf("export const stages")).replace(/: Record<string, Stage>/, ""))
);
const boxes = JSON.parse(readFileSync("src/data/devices.json", "utf8"));
mkdirSync("public/og", { recursive: true });

const backdrop = Buffer.from(
  `<svg width="${W}" height="${H}"><defs><radialGradient id="g" cx="0.8" cy="0.1" r="0.9"><stop offset="0" stop-color="#ffe0c4"/><stop offset="0.7" stop-color="#fff4ea"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`,
);

// sharp refuses layers that hang over the canvas, so cut each one to the visible part first.
async function layer(input, left, top) {
  const { width, height } = await sharp(input).metadata();
  const x = Math.max(0, -left);
  const y = Math.max(0, -top);
  const w = Math.min(width - x, W - Math.max(0, left));
  const h = Math.min(height - y, H - Math.max(0, top));
  if (w <= 0 || h <= 0) return [];
  return [{ input: await sharp(input).extract({ left: x, top: y, width: w, height: h }).toBuffer(), left: left + x, top: top + y }];
}

async function sheets() {
  const card = async (name, angle) =>
    sharp(await sharp(`src/assets/sheets/metronic-${name}.webp`).resize(430).png().toBuffer())
      .rotate(angle, { background: "#0000" })
      .png()
      .toBuffer();
  return [
    ...(await layer(await card("type", -6), 130, 70)),
    ...(await layer(await card("buttons", 6), 610, 60)),
    ...(await layer(await card("colours", 0), 385, 120)),
  ];
}

async function device(slug, ground) {
  const file = `src/assets/devices/${slug}.webp`;
  const { width, height } = await sharp(file).metadata();
  const [bx, by, bw, bh] = boxes[slug];
  const s = Math.min((0.84 * W) / (bw * width), (0.84 * H) / (bh * height));
  const img = await sharp(file).resize(Math.round(width * s)).png().toBuffer();
  const top = ground ? H - s * (by + bh) * height : H / 2 - s * (by + bh / 2) * height;
  return layer(img, Math.round(W / 2 - s * (bx + bw / 2) * width), Math.round(top));
}

async function draw(slug) {
  const { shapes, ground } = stages[slug];
  const layers = [];
  for (const { kind, tone = "crimson", at, rotate = 0 } of shapes) {
    // Same percentages as the page, on a square-ish area in the middle so nothing stretches.
    const img = await sharp(`src/assets/shapes/${kind}-${tone}.webp`).resize(Math.round((at[2] / 100) * 760)).png().toBuffer();
    const turned = await sharp(img).rotate(rotate, { background: "#0000" }).png().toBuffer();
    layers.push(...(await layer(turned, Math.round(220 + (at[0] / 100) * 760), Math.round((at[1] / 100) * H))));
  }
  layers.push(...(boxes[slug] ? await device(slug, ground) : await sheets()));
  await sharp(backdrop).composite(layers).jpeg({ quality: 84 }).toFile(`public/og/${slug}.jpg`);
}

const slugs = Object.keys(stages);
await Promise.all(slugs.map(draw));
console.log(`Drew ${slugs.length} share images`);
