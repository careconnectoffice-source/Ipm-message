// Converts public/hero-building.png into an optimized public/hero-building.webp
// (keeps transparency, max 1800px wide). Run once after adding or changing the PNG:
//   npm run optimize:hero
// Uses `sharp`, which Next.js already installs; no new dependency.
import path from "node:path";
import fs from "node:fs";

const pub = path.resolve(import.meta.dirname, "..", "public");
const input = path.join(pub, "hero-building.png");
const output = path.join(pub, "hero-building.webp");

if (!fs.existsSync(input)) {
  console.error("public/hero-building.png not found. Add the transparent PNG first.");
  process.exit(1);
}

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.error("sharp is not available. Install it with `npm i -D sharp` and run again.");
  process.exit(1);
}

const info = await sharp(input)
  .resize({ width: 1800, withoutEnlargement: true })
  .webp({ quality: 82, alphaQuality: 90, effort: 6 })
  .toFile(output);

const kb = (n) => `${Math.round(n / 1024)} KB`;
console.log(`hero-building.webp: ${info.width}x${info.height}, ${kb(info.size)} (PNG was ${kb(fs.statSync(input).size)})`);
